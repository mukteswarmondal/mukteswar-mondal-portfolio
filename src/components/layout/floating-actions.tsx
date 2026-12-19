'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { WhatsAppBrandIcon } from '@/components/ui/brand-icons';
import { formatWhatsAppUrl } from '@/lib/utils/cn';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { SiteSettings } from '@/types/database';

export function FloatingActions({ settings }: { settings: SiteSettings }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = settings.whatsapp_button_visible
    ? formatWhatsAppUrl(settings.whatsapp_number, settings.whatsapp_prefill_message)
    : null;

  return (
    <div className="no-print fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackAnalyticsEvent('whatsapp_click', { location: 'floating_button' })}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-600 px-4 text-xs font-medium text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-500"
        >
          <WhatsAppBrandIcon className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      ) : null}

      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/90 text-[var(--text-primary)] shadow-md backdrop-blur-md transition-all hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}
