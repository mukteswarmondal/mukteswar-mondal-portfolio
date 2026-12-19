import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MonogramLogo } from '@/components/layout/monogram-logo';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <MonogramLogo size="lg" className="mb-6" />
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">404 — Page Not Found</p>
      <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        The page you requested may have been moved, unpublished, or the URL might be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projects">Explore Projects</Link>
        </Button>
      </div>
    </div>
  );
}
