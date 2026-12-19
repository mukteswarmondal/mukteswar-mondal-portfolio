'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { MonogramLogo } from './monogram-logo';
import { ThemeSwitcher } from './theme-switcher';
import { Button } from '@/components/ui/button';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { NavigationItem, ResumeRecord, SiteSettings } from '@/types/database';

interface NavbarProps {
  settings: SiteSettings;
  navigationItems: NavigationItem[];
  resume: ResumeRecord | null;
}

export function Navbar({ settings, navigationItems, resume }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const resumeHref = resume?.file_url ? '/api/resume/download' : '/resume';

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-[var(--border-color)] bg-[var(--bg-primary)]/80 backdrop-blur-xl shadow-xs'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          aria-label={`${settings.site_name} Home`}
        >
          {settings.logo_url ? (
            <Image
              src={settings.logo_url}
              alt={settings.site_name}
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl object-contain"
            />
          ) : (
            <MonogramLogo size="md" className="transition-transform duration-200 group-hover:scale-105" />
          )}
          <div className="flex flex-col">
            <span className="font-heading text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
              {settings.site_name}
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navigationItems
            .filter((item) => item.is_enabled)
            .map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  target={item.open_in_new_tab ? '_blank' : undefined}
                  rel={item.open_in_new_tab ? 'noopener noreferrer' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group relative px-3 py-2 text-sm font-medium transition-colors rounded-lg',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-[var(--accent-primary)]"
                    />
                  ) : (
                    <span className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[var(--accent-primary)]/70 transition-transform duration-200 group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeSwitcher className="hidden sm:inline-flex" />

          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
            onClick={() => trackAnalyticsEvent('resume_download', { source: 'navbar' })}
          >
            <Link href={resumeHref}>
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </Link>
          </Button>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-primary)]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navigationItems
                .filter((item) => item.is_enabled)
                .map((item) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      ) : null}
                    </Link>
                  );
                })}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
                <ThemeSwitcher />
                <div className="flex items-center gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={resumeHref}>
                      <Download className="h-3.5 w-3.5" />
                      Download CV
                    </Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/contact">Let&apos;s Talk</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
