export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-6 w-32 rounded-full bg-[var(--bg-elevated)] mb-6" />
      <div className="h-12 w-2/3 max-w-xl rounded-2xl bg-[var(--bg-elevated)] mb-4" />
      <div className="h-5 w-1/2 max-w-md rounded-xl bg-[var(--bg-elevated)] mb-12" />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="h-56 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        <div className="h-56 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
        <div className="h-56 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]" />
      </div>
    </div>
  );
}
