import 'server-only';
import { Resend } from 'resend';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import type { ContactEnquiry } from '@/types/database';

interface EmailDispatchResult {
  adminDelivered: boolean;
  adminMessageId: string | null;
  adminError: string | null;
  acknowledgementSent: boolean;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function dispatchEnquiryEmails(enquiry: ContactEnquiry): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  const fromEmail = process.env.EMAIL_FROM?.trim() || 'Portfolio Enquiries <onboarding@resend.dev>';

  const adminClient = createAdminSupabaseClient();

  if (!apiKey || !receiverEmail) {
    if (adminClient) {
      await adminClient.from('email_logs').insert({
        enquiry_id: enquiry.id,
        recipient_email: receiverEmail || 'unconfigured',
        subject: `New Portfolio Enquiry: ${enquiry.full_name}`,
        email_type: 'admin_notification',
        provider: 'resend',
        status: 'failed',
        error_message: 'RESEND_API_KEY or CONTACT_RECEIVER_EMAIL is not configured.',
      });
    }
    return {
      adminDelivered: false,
      adminMessageId: null,
      adminError: 'Email integration credentials not configured.',
      acknowledgementSent: false,
    };
  }

  const resend = new Resend(apiKey);
  let adminDelivered = false;
  let adminMessageId: string | null = null;
  let adminError: string | null = null;
  let acknowledgementSent = false;

  const subject = `New Portfolio Enquiry from ${enquiry.full_name}${enquiry.service_required ? ` — ${enquiry.service_required}` : ''}`;

  const adminHtml = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="margin: 0 0 12px; font-size: 20px; color: #0f172a;">New Portfolio Enquiry</h2>
      <p style="margin: 0 0 20px; color: #475569; font-size: 14px;">Submitted via mukteswar-mondal-portfolio (${escapeHtml(enquiry.source_page || '/contact')})</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #64748b; width: 150px;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(enquiry.full_name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td></tr>
        ${enquiry.phone ? `<tr><td style="padding: 8px 0; color: #64748b;">Phone</td><td style="padding: 8px 0;">${escapeHtml(enquiry.phone)}</td></tr>` : ''}
        ${enquiry.company_name ? `<tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0;">${escapeHtml(enquiry.company_name)}</td></tr>` : ''}
        ${enquiry.service_required ? `<tr><td style="padding: 8px 0; color: #64748b;">Service</td><td style="padding: 8px 0;">${escapeHtml(enquiry.service_required)}</td></tr>` : ''}
        ${enquiry.estimated_budget ? `<tr><td style="padding: 8px 0; color: #64748b;">Budget</td><td style="padding: 8px 0;">${escapeHtml(enquiry.estimated_budget)}</td></tr>` : ''}
        ${enquiry.project_timeline ? `<tr><td style="padding: 8px 0; color: #64748b;">Timeline</td><td style="padding: 8px 0;">${escapeHtml(enquiry.project_timeline)}</td></tr>` : ''}
      </table>
      <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #64748b;">Message</p>
        <p style="margin: 0; white-space: pre-wrap; color: #0f172a; line-height: 1.6;">${escapeHtml(enquiry.message)}</p>
      </div>
    </div>
  `;

  try {
    const res = await resend.emails.send({
      from: fromEmail,
      to: receiverEmail,
      replyTo: enquiry.email,
      subject,
      html: adminHtml,
    });

    if (res.error) {
      adminError = res.error.message;
    } else {
      adminDelivered = true;
      adminMessageId = res.data?.id ?? null;
    }
  } catch (err) {
    adminError = err instanceof Error ? err.message : 'Unknown email dispatch error';
  }

  if (adminClient) {
    await adminClient.from('email_logs').insert({
      enquiry_id: enquiry.id,
      recipient_email: receiverEmail,
      subject,
      email_type: 'admin_notification',
      provider: 'resend',
      provider_message_id: adminMessageId,
      status: adminDelivered ? 'sent' : 'failed',
      error_message: adminError,
    });
  }

  // Send polite client acknowledgement
  const ackSubject = 'Thank you for reaching out — Mukteswar Mondal';
  const ackHtml = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="margin: 0 0 12px; font-size: 20px;">Thank you, ${escapeHtml(enquiry.full_name)}</h2>
      <p style="color: #475569; line-height: 1.65;">
        I have received your message${enquiry.service_required ? ` regarding <strong>${escapeHtml(enquiry.service_required)}</strong>` : ''} and will review the details shortly.
      </p>
      <p style="color: #475569; line-height: 1.65;">
        You can expect a response within 1–2 business days.
      </p>
      <p style="margin-top: 24px; color: #0f172a; font-weight: 600;">Best regards,<br/>Mukteswar Mondal</p>
    </div>
  `;

  try {
    const ackRes = await resend.emails.send({
      from: fromEmail,
      to: enquiry.email,
      subject: ackSubject,
      html: ackHtml,
    });

    acknowledgementSent = !ackRes.error;

    if (adminClient) {
      await adminClient.from('email_logs').insert({
        enquiry_id: enquiry.id,
        recipient_email: enquiry.email,
        subject: ackSubject,
        email_type: 'client_acknowledgement',
        provider: 'resend',
        provider_message_id: ackRes.data?.id ?? null,
        status: acknowledgementSent ? 'sent' : 'failed',
        error_message: ackRes.error?.message ?? null,
      });
    }
  } catch (err) {
    if (adminClient) {
      await adminClient.from('email_logs').insert({
        enquiry_id: enquiry.id,
        recipient_email: enquiry.email,
        subject: ackSubject,
        email_type: 'client_acknowledgement',
        provider: 'resend',
        status: 'failed',
        error_message: err instanceof Error ? err.message : 'Acknowledgement send error',
      });
    }
  }

  return {
    adminDelivered,
    adminMessageId,
    adminError,
    acknowledgementSent,
  };
}
