import { describe, expect, it } from 'vitest';
import {
  calculateReadingTime,
  escapeCsvCell,
  formatDateRange,
  formatWhatsAppUrl,
  slugify,
} from '@/lib/utils/cn';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import {
  buildPersonSchema,
  buildWebsiteSchema,
} from '@/lib/seo/structured-data';

describe('Utility & SEO Helpers', () => {
  it('slugifies titles consistently', () => {
    expect(slugify('Multi-Store Retail ERP Software!')).toBe('multi-store-retail-erp-software');
  });

  it('calculates reading time accurately', () => {
    const words = Array.from({ length: 450 }, () => 'software').join(' ');
    expect(calculateReadingTime(`<p>${words}</p>`)).toBe(3);
  });

  it('formats date ranges and CSV cells safely', () => {
    expect(formatDateRange('2024-01-15', null, true)).toContain('Present');
    expect(escapeCsvCell('Hello "World"')).toBe('"Hello ""World"""');
    expect(formatWhatsAppUrl('+91 98765-43210', 'Hi')).toBe('https://wa.me/919876543210?text=Hi');
  });

  it('builds Person and WebSite JSON-LD with verified social links', () => {
    const person = buildPersonSchema(PREVIEW_PORTFOLIO_BUNDLE);
    expect(person['@type']).toBe('Person');
    expect(person.name).toBe('Mukteswar Mondal');
    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/mukteswarmondal722',
      'https://github.com/mukteswarmondal',
      'https://www.facebook.com/mukteswarmondal722',
      'https://www.unbroken-tech.in',
      'https://wa.me/917439741446',
    ]);

    const site = buildWebsiteSchema(PREVIEW_PORTFOLIO_BUNDLE);
    expect(site['@type']).toBe('WebSite');
  });
});
