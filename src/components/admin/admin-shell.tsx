'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  Award,
  BarChart3,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Palette,
  PenSquare,
  Search,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sparkles,
  Tags,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { MonogramLogo } from '@/components/layout/monogram-logo';
import { ThemeSwitcher } from '@/components/layout/theme-switcher';
import { Button } from '@/components/ui/button';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Enquiries & Leads', href: '/admin/enquiries', icon: Inbox },
      { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Personal Brand',
    items: [
      { label: 'Profile', href: '/admin/profile', icon: User },
      { label: 'Hero & Roles', href: '/admin/hero', icon: Sparkles },
      { label: 'About & Company', href: '/admin/about', icon: FileText },
      { label: 'Resume / CV', href: '/admin/resume', icon: FileText },
      { label: 'Social Links', href: '/admin/social-links', icon: Share2 },
    ],
  },
  {
    label: 'Credentials & Portfolio',
    items: [
      { label: 'Experience', href: '/admin/experience', icon: Briefcase },
      { label: 'Education', href: '/admin/education', icon: GraduationCap },
      { label: 'Skills', href: '/admin/skills', icon: Code2 },
      { label: 'Projects', href: '/admin/projects', icon: FolderGit2 },
      { label: 'Services', href: '/admin/services', icon: Wrench },
      { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
      { label: 'Certifications', href: '/admin/certifications', icon: ShieldCheck },
      { label: 'Achievements', href: '/admin/achievements', icon: Award },
    ],
  },
  {
    label: 'Publishing & Media',
    items: [
      { label: 'Blog CMS', href: '/admin/blog', icon: PenSquare },
      { label: 'Categories', href: '/admin/categories', icon: Tags },
      { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
    ],
  },
  {
    label: 'Growth & System',
    items: [
      { label: 'SEO Manager', href: '/admin/seo', icon: Search },
      { label: 'Appearance', href: '/admin/appearance', icon: Palette },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
      { label: 'Security & MFA', href: '/admin/security', icon: Shield },
      { label: 'Activity Logs', href: '/admin/activity-logs', icon: Activity },
    ],
  },
];

export function AdminShell({
  adminEmail,
  adminName,
  children,
}: {
  adminEmail: string;
  adminName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-[var(--border-color)] px-5">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5">
          <MonogramLogo size="sm" />
          <div>
            <p className="font-heading text-sm font-bold leading-none">Admin CMS</p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">Mukteswar Portfolio</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="rounded-lg p-1.5 text-[var(--text-secondary)] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors',
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-[var(--border-color)] p-4 space-y-3">
        <div className="rounded-xl bg-[var(--bg-secondary)] px-3 py-2">
          <p className="truncate text-xs font-semibold text-[var(--text-primary)]">{adminName}</p>
          <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">{adminEmail}</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleSignOut} className="w-full justify-start">
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[var(--border-color)] bg-[var(--bg-card)] lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-72 border-r border-[var(--border-color)] bg-[var(--bg-card)]">
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:inline">
              Protected Workspace
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <Button asChild variant="outline" size="sm">
              <Link href="/" target="_blank">
                <Globe className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">View Public Site</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
