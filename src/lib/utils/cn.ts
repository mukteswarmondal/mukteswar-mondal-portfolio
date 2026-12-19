import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function calculateReadingTime(htmlOrText: string): number {
  const plain = htmlOrText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!plain) return 1;
  const words = plain.split(' ').length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDateRange(startDate?: string | null, endDate?: string | null, isCurrent?: boolean): string {
  const formatSingle = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  };
  if (!startDate && !endDate) return isCurrent ? 'Present' : '';
  const start = startDate ? formatSingle(startDate) : '';
  const end = isCurrent ? 'Present' : endDate ? formatSingle(endDate) : '';
  if (start && end) return `${start} — ${end}`;
  return start || end;
}

export function formatReadableDate(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  const escaped = str.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function formatWhatsAppUrl(rawNumber?: string | null, message?: string | null): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const textParam = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${textParam}`;
}
