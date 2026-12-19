'use client';

import { useState } from 'react';
import { Download, MessageSquarePlus, Search } from 'lucide-react';
import { toast } from 'sonner';
import { addEnquiryNoteAction, updateEnquiryStatusAction } from '@/actions/admin';
import { formatReadableDate } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import type { ContactEnquiry, EnquiryNote, EnquiryStatus } from '@/types/database';

const STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
  'Converted',
  'Closed',
  'Spam',
];

export function EnquiriesManager({ initialEnquiries }: { initialEnquiries: ContactEnquiry[] }) {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<ContactEnquiry | null>(null);
  const [noteText, setNoteText] = useState('');

  const filtered = enquiries.filter((item) => {
    const q = search.toLowerCase();
    const matchesQ =
      !q ||
      item.full_name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      (item.company_name ?? '').toLowerCase().includes(q) ||
      (item.service_required ?? '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  const changeStatus = async (id: string, status: EnquiryStatus) => {
    const res = await updateEnquiryStatusAction({ id, status });
    if (!res.success) {
      toast.error(res.error || 'Could not update status');
      return;
    }
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    if (selected?.id === id) {
      setSelected({ ...selected, status });
    }
    toast.success(`Lead moved to ${status}`);
  };

  const submitNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !noteText.trim()) return;
    const res = await addEnquiryNoteAction({ enquiry_id: selected.id, note: noteText.trim() });
    if (!res.success || !res.data) {
      toast.error(res.error || 'Failed to add note');
      return;
    }
    const newNote = res.data as EnquiryNote;
    const updatedNotes = [newNote, ...(selected.notes ?? [])];
    setSelected({ ...selected, notes: updatedNotes });
    setEnquiries((prev) =>
      prev.map((item) => (item.id === selected.id ? { ...item, notes: updatedNotes } : item))
    );
    setNoteText('');
    toast.success('Internal note added');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Enquiries &amp; Lead CRM</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Track lead pipeline stages, email delivery statuses, internal notes, and export CSV reports.
          </p>
        </div>
        <Button asChild variant="outline">
          <a href="/api/admin/enquiries/export">
            <Download className="h-4 w-4" />
            Export Leads CSV
          </a>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input
            placeholder="Search name, email, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs"
        >
          <option value="all">All Lead Stages</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--border-color)]">
            {filtered.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-semibold">{item.full_name}</p>
                    <Badge variant={item.status === 'Converted' ? 'success' : item.status === 'Spam' ? 'destructive' : 'default'}>
                      {item.status}
                    </Badge>
                    <Badge variant={item.email_delivery_status === 'sent' ? 'outline' : 'warning'}>
                      Email: {item.email_delivery_status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {item.email} {item.phone ? `· ${item.phone}` : ''} {item.service_required ? `· ${item.service_required}` : ''}
                  </p>
                  <p className="line-clamp-1 text-xs text-[var(--text-muted)]">{item.message}</p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => changeStatus(item.id, e.target.value as EnquiryStatus)}
                    className="h-9 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <Button variant="outline" size="sm" onClick={() => setSelected(item)}>
                    View &amp; Notes
                  </Button>
                </div>
              </div>
            ))}
            {filtered.length === 0 ? (
              <p className="p-10 text-center text-sm text-[var(--text-secondary)]">
                No enquiries match the current filter.
              </p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selected?.full_name}</DialogTitle>
          </DialogHeader>
          {selected ? (
            <div className="space-y-5 text-sm">
              <div className="grid gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 p-4 sm:grid-cols-2 text-xs">
                <p><strong>Email:</strong> {selected.email}</p>
                <p><strong>Phone:</strong> {selected.phone || '—'}</p>
                <p><strong>Company:</strong> {selected.company_name || '—'}</p>
                <p><strong>Service:</strong> {selected.service_required || '—'}</p>
                <p><strong>Budget:</strong> {selected.estimated_budget || '—'}</p>
                <p><strong>Timeline:</strong> {selected.project_timeline || '—'}</p>
                <p><strong>Submitted:</strong> {formatReadableDate(selected.created_at)}</p>
                <p><strong>Email Delivery:</strong> {selected.email_delivery_status}</p>
              </div>

              <div className="rounded-xl border border-[var(--border-color)] p-4">
                <p className="font-mono text-[11px] uppercase text-[var(--text-muted)] mb-1.5">Message</p>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{selected.message}</p>
              </div>

              <form onSubmit={submitNote} className="space-y-2.5">
                <Textarea
                  rows={2}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add an internal follow-up note..."
                />
                <Button type="submit" size="sm">
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  Add Internal Note
                </Button>
              </form>

              {selected.notes && selected.notes.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Internal Notes</p>
                  {selected.notes.map((n) => (
                    <div key={n.id} className="rounded-xl border border-[var(--border-color)] p-3 text-xs">
                      <p className="text-[var(--text-primary)]">{n.note}</p>
                      <p className="mt-1 text-[var(--text-muted)]">
                        {n.author_name} · {formatReadableDate(n.created_at)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
