'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const MODES = [
  { key: 'light', label: 'Light theme', icon: Sun },
  { key: 'dark', label: 'Dark theme', icon: Moon },
  { key: 'system', label: 'System theme', icon: Monitor },
] as const;

const emptySubscribe = () => () => {};

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        className={cn(
          'inline-flex h-9 w-[102px] items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1',
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/85 p-1 backdrop-blur-xs',
        className
      )}
    >
      {MODES.map(({ key, label, icon: Icon }) => {
        const active = (theme ?? 'system') === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => setTheme(key)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 cursor-pointer',
              active
                ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
