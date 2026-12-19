'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactEnquirySchema, type ContactEnquiryInput } from '@/lib/validations/schemas';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/form-controls';
import { trackAnalyticsEvent } from '@/lib/analytics/events';

const BUDGET_OPTIONS = [
  'Under $1,000 / ₹75,000',
  '$1,000 – $3,000 / ₹75k – ₹2.5L',
  '$3,000 – $7,500 / ₹2.5L – ₹6L',
  '$7,500+ / ₹6L+',
  'To be discussed',
];

const TIMELINE_OPTIONS = [
  'Immediate (1–2 weeks)',
  'Short-term (1–2 months)',
  'Medium-term (2–4 months)',
  'Flexible / Ongoing',
];

interface ContactFormProps {
  services: Array<{ title: string; slug: string }>;
  defaultService?: string;
  sourcePage?: string;
  isPreviewMode?: boolean;
}

export function ContactForm({
  services,
  defaultService,
  sourcePage = '/contact',
  isPreviewMode = false,
}: ContactFormProps) {
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      company_name: '',
      service_required: defaultService ?? '',
      estimated_budget: '',
      project_timeline: '',
      message: '',
      privacy_consent: false,
      website_honeypot: '',
      source_page: sourcePage,
    },
  });

  const onSubmit = async (values: ContactEnquiryInput) => {
    setServerError(null);
    setServerSuccess(null);
    trackAnalyticsEvent('contact_form_submit', {
      service: values.service_required || 'general',
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.success) {
        setServerError(payload.error || 'Unable to submit your enquiry right now.');
        return;
      }

      // Fire generate_lead ONLY after verified database storage succeeds
      trackAnalyticsEvent('generate_lead', {
        service: values.service_required || 'general',
      });
      setServerSuccess(
        payload.message || 'Thank you! Your enquiry has been received and saved.'
      );
      reset({
        full_name: '',
        email: '',
        phone: '',
        company_name: '',
        service_required: defaultService ?? '',
        estimated_budget: '',
        project_timeline: '',
        message: '',
        privacy_consent: false,
        website_honeypot: '',
        source_page: sourcePage,
      });
    } catch {
      setServerError('Network error while sending your enquiry. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {isPreviewMode ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
          Preview Mode active: Form submissions require configured Supabase credentials and will not simulate fake delivery.
        </div>
      ) : null}

      {serverSuccess ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Enquiry Received</p>
            <p className="mt-0.5 text-xs opacity-90">{serverSuccess}</p>
          </div>
        </div>
      ) : null}

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      {/* Hidden honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_honeypot">Leave this field empty</label>
        <input id="website_honeypot" type="text" tabIndex={-1} autoComplete="off" {...register('website_honeypot')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="full_name">Full Name *</Label>
          <Input id="full_name" placeholder="Your full name" {...register('full_name')} />
          {errors.full_name ? (
            <p className="text-xs text-red-500">{errors.full_name.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address *</Label>
          <Input id="email" type="email" placeholder="you@company.com" {...register('email')} />
          {errors.email ? <p className="text-xs text-red-500">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input id="phone" type="tel" placeholder="+91 ..." {...register('phone')} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company_name">Company / Organization</Label>
          <Input id="company_name" placeholder="Optional" {...register('company_name')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="service_required">Service Required</Label>
          <select
            id="service_required"
            {...register('service_required')}
            className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <option value="">Select a service...</option>
            {services.map((srv) => (
              <option key={srv.slug} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="Full-Time / Freelance Role">Full-Time / Freelance Role</option>
            <option value="Other / General Enquiry">Other / General Enquiry</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="estimated_budget">Estimated Budget</Label>
          <select
            id="estimated_budget"
            {...register('estimated_budget')}
            className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <option value="">Select range...</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="project_timeline">Project Timeline</Label>
          <select
            id="project_timeline"
            {...register('project_timeline')}
            className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <option value="">Select timeline...</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Project Details / Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Describe your objectives, key features, or opportunity..."
          {...register('message')}
        />
        {errors.message ? <p className="text-xs text-red-500">{errors.message.message}</p> : null}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
          <input
            type="checkbox"
            {...register('privacy_consent')}
            className="mt-0.5 h-4 w-4 rounded border-[var(--border-color)] accent-[var(--accent-primary)]"
          />
          <span>
            I consent to storing my submitted enquiry details to respond to my request, in accordance with the{' '}
            <Link href="/privacy-policy" className="text-[var(--accent-primary)] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacy_consent ? (
          <p className="text-xs text-red-500">{errors.privacy_consent.message}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Enquiry
          </>
        )}
      </Button>
    </form>
  );
}
