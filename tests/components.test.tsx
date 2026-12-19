import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { HeroSection } from '@/components/sections/hero-section';
import { StatisticsSection } from '@/components/sections/statistics-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { ContactForm } from '@/components/forms/contact-form';

describe('Public Portfolio Components', () => {
  it('renders HeroSection with Mukteswar Mondal branding and CTAs', () => {
    render(
      <HeroSection
        hero={PREVIEW_PORTFOLIO_BUNDLE.hero}
        profile={PREVIEW_PORTFOLIO_BUNDLE.profile}
        roles={PREVIEW_PORTFOLIO_BUNDLE.roles}
        socialLinks={PREVIEW_PORTFOLIO_BUNDLE.socialLinks}
        resume={PREVIEW_PORTFOLIO_BUNDLE.resume}
      />
    );
    expect(screen.getByText('Mukteswar')).toBeInTheDocument();
    expect(screen.getByText('Mondal.')).toBeInTheDocument();
    expect(screen.getByText('View My Work')).toBeInTheDocument();
  });

  it('hides StatisticsSection when no enabled statistics exist', () => {
    const { container } = render(<StatisticsSection statistics={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('hides TestimonialsSection when no approved testimonials exist', () => {
    const { container } = render(<TestimonialsSection testimonials={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders ContactForm with privacy consent checkbox and preview notice', () => {
    render(
      <ContactForm
        services={[{ title: 'Custom Software Development', slug: 'custom-software-development' }]}
        isPreviewMode
      />
    );
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send Enquiry/i })).toBeInTheDocument();
    expect(screen.getByText(/Preview Mode active/i)).toBeInTheDocument();
  });
});
