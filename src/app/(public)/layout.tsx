import { Suspense } from 'react';
import Link from 'next/link';
import { Wrench } from 'lucide-react';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { getCurrentAdmin } from '@/lib/auth/admin';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingActions } from '@/components/layout/floating-actions';
import { MonogramLogo } from '@/components/layout/monogram-logo';

async function MaintenanceGate({
  maintenanceMode,
  maintenanceMessage,
  siteName,
  children,
}: {
  maintenanceMode: boolean;
  maintenanceMessage: string | null;
  siteName: string;
  children: React.ReactNode;
}) {
  if (!maintenanceMode) {
    return <>{children}</>;
  }

  const admin = await getCurrentAdmin();
  if (admin) {
    return (
      <>
        <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-700 dark:text-amber-300">
          Maintenance mode is active for public visitors. You are viewing this site as an authenticated administrator.{' '}
          <Link href="/admin/appearance" className="font-semibold underline">
            Manage in Admin
          </Link>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <MonogramLogo size="lg" className="mb-6" />
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-mono text-[var(--accent-primary)] mb-4">
        <Wrench className="h-3.5 w-3.5" />
        <span>Scheduled Maintenance</span>
      </div>
      <h1 className="font-heading text-3xl font-bold sm:text-4xl">{siteName}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        {maintenanceMessage || 'We are currently performing scheduled updates. Please check back shortly.'}
      </p>
      <Link
        href="/admin/login"
        className="mt-8 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-4"
      >
        Administrator Sign In
      </Link>
    </div>
  );
}

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bundle = await getPublicPortfolioBundle();

  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-primary)]" />}>
      <MaintenanceGate
        maintenanceMode={bundle.settings.maintenance_mode}
        maintenanceMessage={bundle.settings.maintenance_message}
        siteName={bundle.settings.site_name}
      >
        <div className="flex min-h-screen flex-col">
          {bundle.isPreviewMode ? (
            <div className="no-print border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/90 px-4 py-1.5 text-center text-xs text-[var(--text-secondary)]">
              <span className="font-mono font-medium text-[var(--accent-primary)]">Preview Mode</span>{' '}
              — Rendering local sample content. Configure Supabase environment variables for live CMS data.
            </div>
          ) : null}

          <Navbar
            settings={bundle.settings}
            navigationItems={bundle.navigationItems}
            resume={bundle.resume}
          />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer
            settings={bundle.settings}
            profile={bundle.profile}
            navigationItems={bundle.navigationItems}
            socialLinks={bundle.socialLinks}
            isPreviewMode={bundle.isPreviewMode}
          />

          <FloatingActions settings={bundle.settings} />
        </div>
      </MaintenanceGate>
    </Suspense>
  );
}
