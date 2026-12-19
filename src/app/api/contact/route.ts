import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { contactEnquirySchema } from '@/lib/validations/schemas';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { getSupabaseConfig } from '@/lib/supabase/env';
import { dispatchEnquiryEmails } from '@/lib/email/resend';
import type { ContactEnquiry } from '@/types/database';

// Lightweight per-instance sliding-window rate limiter (backed up by DB IP hash check)
const ipHits = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 32);
}

function makeFingerprint(email: string, message: string): string {
  return crypto
    .createHash('sha256')
    .update(`${email.toLowerCase().trim()}::${message.trim()}`)
    .digest('hex');
}

function isMemoryRateLimited(ipHash: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ipHash) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ipHash, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ipHash, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Please check the form fields.';
      return NextResponse.json({ success: false, error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;

    // Honeypot check (silently reject spam bots without giving feedback)
    if (data.website_honeypot && data.website_honeypot.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Submission rejected by spam protection.' },
        { status: 400 }
      );
    }

    const { isConfigured, hasAdminKey } = getSupabaseConfig();
    if (!isConfigured || !hasAdminKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Contact database is not configured yet. Configure Supabase environment variables to accept live submissions.',
        },
        { status: 503 }
      );
    }

    const adminClient = createAdminSupabaseClient();
    if (!adminClient) {
      return NextResponse.json(
        { success: false, error: 'Database service unavailable.' },
        { status: 503 }
      );
    }

    const forwardedFor = request.headers.get('x-forwarded-for') || 'unknown';
    const clientIp = forwardedFor.split(',')[0]?.trim() || 'unknown';
    const ipHash = hashIp(clientIp);
    const userAgent = request.headers.get('user-agent')?.slice(0, 300) || null;
    const fingerprint = makeFingerprint(data.email, data.message);

    if (isMemoryRateLimited(ipHash)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a few minutes before submitting again.' },
        { status: 429 }
      );
    }

    // DB-level rate limit check (last 10 minutes)
    const tenMinutesAgo = new Date(Date.now() - RATE_WINDOW_MS).toISOString();
    const { count: recentIpCount } = await adminClient
      .from('contact_enquiries')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', tenMinutesAgo);

    if ((recentIpCount ?? 0) >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { success: false, error: 'Rate limit exceeded. Please wait before sending another enquiry.' },
        { status: 429 }
      );
    }

    // Duplicate submission prevention (same email + message within 30 minutes)
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const { data: existingDup } = await adminClient
      .from('contact_enquiries')
      .select('id')
      .eq('submission_fingerprint', fingerprint)
      .gte('created_at', thirtyMinutesAgo)
      .maybeSingle();

    if (existingDup) {
      return NextResponse.json(
        {
          success: false,
          error: 'This exact enquiry was already received recently. Thank you for your patience.',
        },
        { status: 409 }
      );
    }

    // Persist enquiry first (even if email delivery later fails)
    const { data: inserted, error: insertError } = await adminClient
      .from('contact_enquiries')
      .insert({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone || null,
        company_name: data.company_name || null,
        service_required: data.service_required || null,
        estimated_budget: data.estimated_budget || null,
        project_timeline: data.project_timeline || null,
        message: data.message,
        privacy_consent: true,
        status: 'New',
        email_delivery_status: 'pending',
        ip_hash: ipHash,
        user_agent: userAgent,
        submission_fingerprint: fingerprint,
        source_page: data.source_page ?? '/contact',
      })
      .select('*')
      .single<ContactEnquiry>();

    if (insertError || !inserted) {
      return NextResponse.json(
        { success: false, error: 'Unable to store enquiry. Please try again.' },
        { status: 500 }
      );
    }

    // Attempt Resend email dispatch & record delivery status separately
    const emailResult = await dispatchEnquiryEmails(inserted);

    await adminClient
      .from('contact_enquiries')
      .update({
        email_delivery_status: emailResult.adminDelivered ? 'sent' : 'failed',
        email_error: emailResult.adminError,
        acknowledgement_sent: emailResult.acknowledgementSent,
      })
      .eq('id', inserted.id);

    return NextResponse.json({
      success: true,
      enquiryId: inserted.id,
      emailDelivered: emailResult.adminDelivered,
      message: 'Thank you! Your enquiry has been saved and I will respond shortly.',
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
