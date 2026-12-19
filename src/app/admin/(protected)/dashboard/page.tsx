import Link from 'next/link';
import {
  ArrowRight,
  FolderGit2,
  Inbox,
  PenSquare,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { getAdminDashboardData } from '@/lib/data/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatReadableDate } from '@/lib/utils/cn';
import type { ActivityLog, ContactEnquiry } from '@/types/database';

export default async function AdminDashboardPage() {
  const { admin, stats, recentEnquiries, recentActivities } = await getAdminDashboardData();

  const statCards = [
    {
      label: 'Portfolio Projects',
      value: stats.totalProjects,
      sub: `${stats.publishedProjects} published`,
      icon: FolderGit2,
      href: '/admin/projects',
    },
    {
      label: 'Blog Articles',
      value: stats.publishedBlogs,
      sub: `${stats.totalBlogs} total posts`,
      icon: PenSquare,
      href: '/admin/blog',
    },
    {
      label: 'Total Enquiries',
      value: stats.totalEnquiries,
      sub: `${stats.newEnquiries} new leads`,
      icon: Inbox,
      href: '/admin/enquiries',
    },
    {
      label: 'Lead Conversion',
      value: `${stats.conversionRate}%`,
      sub: `${stats.convertedEnquiries} converted`,
      icon: TrendingUp,
      href: '/admin/analytics',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {admin.adminRecord.full_name}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage your personal brand, portfolio case studies, blog articles, SEO, and incoming enquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm">
            <Link href="/admin/projects">
              <Plus className="h-3.5 w-3.5" />
              New Project
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/blog">
              <Plus className="h-3.5 w-3.5" />
              New Article
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="group">
              <Card className="transition-all hover:border-[var(--accent-primary)]/45">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {card.label}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-heading text-3xl font-bold">{card.value}</p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{card.sub}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Enquiries</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/enquiries">
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentEnquiries.length === 0 ? (
              <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
                No enquiries received yet.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-color)]">
                {(recentEnquiries as ContactEnquiry[]).map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{item.full_name}</p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {item.service_required || 'General Enquiry'} · {item.email}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge variant={item.status === 'New' ? 'default' : 'secondary'}>
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Activity</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/activity-logs">
                Audit Log <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentActivities.length === 0 ? (
              <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
                No admin activity logged yet.
              </p>
            ) : (
              <div className="space-y-3">
                {(recentActivities as ActivityLog[]).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        {log.action} · <span className="font-mono">{log.entity_type}</span>
                      </p>
                      <p className="text-[var(--text-muted)]">{log.actor_email || 'System'}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                      {formatReadableDate(log.created_at)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
