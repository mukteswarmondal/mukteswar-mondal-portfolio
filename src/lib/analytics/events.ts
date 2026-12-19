'use client';

export type PortfolioAnalyticsEvent =
  | 'generate_lead'
  | 'contact_form_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'resume_download'
  | 'project_view'
  | 'service_view'
  | 'social_link_click'
  | 'book_meeting_click';

const firedOnceKeys = new Set<string>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches configured analytics events without personal form fields (PII).
 */
export function trackAnalyticsEvent(
  eventName: PortfolioAnalyticsEvent,
  params?: Record<string, string | number | boolean>,
  dedupeKey?: string
) {
  if (typeof window === 'undefined') return;

  if (dedupeKey) {
    const key = `${eventName}:${dedupeKey}`;
    if (firedOnceKeys.has(key)) return;
    firedOnceKeys.add(key);
  }

  const safeParams = params ? { ...params } : {};

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...safeParams,
    });
  }

  if (typeof window.clarity === 'function') {
    window.clarity('event', eventName);
  }
}
