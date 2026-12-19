'use client';

import Link from 'next/link';
import { Download, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { ResumeRecord } from '@/types/database';

export function ResumeActions({ resume }: { resume: ResumeRecord | null }) {
  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      {resume?.file_url ? (
        <Button
          asChild
          onClick={() => trackAnalyticsEvent('resume_download', { source: 'resume_page' })}
        >
          <a href="/api/resume/download">
            <Download className="h-4 w-4" />
            Download Uploaded CV (PDF)
          </a>
        </Button>
      ) : (
        <Button asChild variant="outline">
          <Link href="/contact">Request PDF Resume</Link>
        </Button>
      )}

      <Button variant="outline" onClick={() => window.print()}>
        <Printer className="h-4 w-4" />
        Print / Save as PDF
      </Button>
    </div>
  );
}
