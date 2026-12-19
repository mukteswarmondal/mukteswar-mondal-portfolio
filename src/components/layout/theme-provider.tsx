'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ThemeMode } from '@/types/database';

export function ThemeProvider({
  children,
  defaultTheme = 'system',
}: {
  children: React.ReactNode;
  defaultTheme?: ThemeMode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultTheme}
      enableSystem
      disableTransitionOnChange={false}
      storageKey="mukteswar-portfolio-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
