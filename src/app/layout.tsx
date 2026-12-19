import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { AnalyticsScripts } from '@/components/analytics/analytics-scripts';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { getSiteUrl } from '@/lib/supabase/env';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#070b14' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  const siteUrl = getSiteUrl();
  const homeSeo = bundle.pageSeo.find((s) => s.page_slug === '/');
  const gscCode =
    bundle.settings.gsc_verification_code?.trim() ||
    process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: homeSeo?.meta_title || 'Mukteswar Mondal | Software Developer & Technology Entrepreneur',
      template: '%s | Mukteswar Mondal',
    },
    description:
      homeSeo?.meta_description ||
      "Explore Mukteswar Mondal's portfolio, software development projects, technical expertise, professional experience and custom digital solutions.",
    verification: gscCode ? { google: gscCode } : undefined,
    icons: bundle.settings.favicon_url
      ? { icon: bundle.settings.favicon_url }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bundle = await getPublicPortfolioBundle();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent-primary)]/20 selection:text-[var(--text-primary)]">
        <ThemeProvider defaultTheme={bundle.settings.default_theme}>
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
        <AnalyticsScripts settings={bundle.settings} />
      </body>
    </html>
  );
}
