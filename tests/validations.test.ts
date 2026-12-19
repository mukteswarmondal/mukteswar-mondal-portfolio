import { describe, expect, it } from 'vitest';
import {
  blogPostSchema,
  contactEnquirySchema,
  projectSchema,
  serviceSchema,
} from '@/lib/validations/schemas';

describe('Validation Schemas', () => {
  it('validates a legitimate contact enquiry', () => {
    const result = contactEnquirySchema.safeParse({
      full_name: 'Aarav Sen',
      email: 'aarav@example.com',
      phone: '+91 9876543210',
      company_name: 'Acme Systems',
      service_required: 'ERP Software Development',
      estimated_budget: '$3,000 – $7,500',
      project_timeline: 'Short-term (1–2 months)',
      message: 'We need a multi-branch inventory and billing ERP platform.',
      privacy_consent: true,
      website_honeypot: '',
    });
    expect(result.success).toBe(true);
  });

  it('rejects contact enquiry without privacy consent', () => {
    const result = contactEnquirySchema.safeParse({
      full_name: 'Aarav Sen',
      email: 'aarav@example.com',
      message: 'Interested in building a corporate website.',
      privacy_consent: false,
    });
    expect(result.success).toBe(false);
  });

  it('rejects contact enquiry when honeypot is filled', () => {
    const result = contactEnquirySchema.safeParse({
      full_name: 'Bot Name',
      email: 'bot@spam.test',
      message: 'Automated spam message content here.',
      privacy_consent: true,
      website_honeypot: 'http://spam-link.example',
    });
    expect(result.success).toBe(false);
  });

  it('enforces lowercase slug format on projects and blog posts', () => {
    const invalidProj = projectSchema.safeParse({
      title: 'Test Project',
      slug: 'Invalid Slug!',
      short_description: 'Valid short description for test project.',
    });
    expect(invalidProj.success).toBe(false);

    const validBlog = blogPostSchema.safeParse({
      title: 'Clean Architecture Notes',
      slug: 'clean-architecture-notes',
      content_html: '<p>Clean architecture content paragraph.</p>',
      status: 'draft',
      tags: ['Architecture'],
    });
    expect(validBlog.success).toBe(true);
  });

  it('validates service creation payload', () => {
    const res = serviceSchema.safeParse({
      title: 'Custom Software Development',
      slug: 'custom-software-development',
      short_description: 'Tailored software solutions built for operational clarity.',
      is_enabled: true,
      show_price: false,
    });
    expect(res.success).toBe(true);
  });
});
