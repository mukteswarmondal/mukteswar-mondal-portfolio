import { Suspense } from 'react';
import { requireAdmin } from '@/lib/auth/admin';
import { AdminShell } from '@/components/admin/admin-shell';

export const metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
};

async function ProtectedAdminGate({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <AdminShell
      adminEmail={admin.email}
      adminName={admin.adminRecord.full_name}
    >
      {children}
    </AdminShell>
  );
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-primary)] p-8 text-sm text-[var(--text-secondary)]">Verifying administrator session...</div>}>
      <ProtectedAdminGate>{children}</ProtectedAdminGate>
    </Suspense>
  );
}
