import type { SVGProps } from 'react';
import { DynamicIcon } from './dynamic-icon';
import { FigmaBrandIcon, GitHubBrandIcon } from './brand-icons';

function BadgeGlyph({
  bg,
  fg = '#FFFFFF',
  label,
  fontSize = 9,
}: {
  bg: string;
  fg?: string;
  label: string;
  fontSize?: number;
}) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill={bg} />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill={fg}
        fontSize={fontSize}
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

function ReactLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextJsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10.5" fill="#0F172A" stroke="#334155" strokeWidth="1" />
      <path d="M8.5 16.5V7.5L16.8 18.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 7.5V13.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function TailwindLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true" {...props}>
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.86 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.14 14.46 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.86 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.14 9.46 12 7 12Z" />
    </svg>
  );
}

function Html5Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#EF652A" d="M12 3.5v16.9l5.9-1.6L19.2 3.5H12z" />
      <path fill="#FFFFFF" d="M12 10.5H8.6l-.2-2.2H12V6.1H6.2l.6 6.6H12v-2.2Zm0 5.9l-2.7-.7-.2-2H6.9l.3 3.7 4.8 1.3V16.4Zm0-5.9v2.2h2.9l-.3 3.1-2.6.7v2.3l4.7-1.3.6-7H12Zm0-4.4v2.2h5.6l.2-2.2H12Z" />
    </svg>
  );
}

function Css3Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#33A9DC" d="M12 3.5v16.9l5.9-1.6L19.2 3.5H12z" />
      <path fill="#FFFFFF" d="M12 10.4H7.2l.2 2.2H12v-2.2Zm0-4.3H6.6l.2 2.2H12V6.1Zm0 10.3l-2.7-.7-.2-2H6.9l.3 3.7 4.8 1.3v-2.3Zm0-6v2.2h2.9l-.3 3.1-2.6.7v2.3l4.7-1.3.6-7H12Zm0-4.3v2.2h5.5l.2-2.2H12Z" />
    </svg>
  );
}

function NodeJsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#339933" d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2Z" />
      <text x="12" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
        JS
      </text>
    </svg>
  );
}

function SupabaseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#3ECF8E" d="M13.3 21.3c-.5.7-1.6.3-1.6-.6V13h7.8c1 0 1.6 1.1 1 1.9l-7.2 6.4Z" />
      <path fill="#249361" d="M10.7 2.7c.5-.7 1.6-.3 1.6.6V11H4.5c-1 0-1.6-1.1-1-1.9l7.2-6.4Z" />
    </svg>
  );
}

function PostgresLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="7" rx="7.5" ry="3.3" fill="#336791" />
      <path fill="#336791" d="M4.5 7v10c0 1.8 3.4 3.3 7.5 3.3s7.5-1.5 7.5-3.3V7c0 1.8-3.4 3.3-7.5 3.3S4.5 8.8 4.5 7Z" />
      <ellipse cx="12" cy="7" rx="6" ry="2" fill="#6395C2" />
    </svg>
  );
}

function FlutterLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#45D1FD" d="M14.3 2 4.5 11.8l3 3L20.3 2h-6Z" />
      <path fill="#02569B" d="M14.3 11.2 9 16.5l5.3 5.5h6l-5.3-5.5 5.3-5.3h-6Z" />
      <path fill="#45D1FD" d="M9 16.5 12 13.5l3 3-3 3-3-3Z" />
    </svg>
  );
}

function DartLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#0175C2" d="M5 6.5 12 3l8 8v7l-3.5 3H8.5L3 15.5V8.5L5 6.5Z" />
      <path fill="#13B9FD" d="M5 6.5 15.5 6.5 20 11v7l-9-9L5 6.5Z" />
    </svg>
  );
}

function LaravelLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FF2D20" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 5.5 8 3.5l4 2v9l4.5-2.5 3.5 2v4l-8 4.5-8-4.5v-12.5Z" />
      <path d="M8 14.5 12 12.5" />
    </svg>
  );
}

function VercelLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M12 3 22 20H2L12 3Z" />
    </svg>
  );
}

function NetlifyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#00C7B7" d="M12 2 22 12 12 22 2 12 12 2Z" />
      <path fill="#FFFFFF" d="M9.2 15.5V8.5h1.6l3.4 4.4V8.5h1.5v7h-1.6l-3.4-4.4v4.4H9.2Z" />
    </svg>
  );
}

function GitLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#F05032" d="M21.6 11.2 12.8 2.4a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2.1-2.1v5.5a1.4 1.4 0 1 1-1.2 0V9.2a1.4 1.4 0 0 1-.8-1.8L8.4 5.1 2.4 11.2a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.8Z" />
    </svg>
  );
}

function VSCodeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#007ACC" d="M17.5 2 8.2 10.6 4.4 7.7 2.5 8.8v6.4l1.9 1.1 3.8-2.9L17.5 22l4-1.8V3.8L17.5 2Zm0 4.5v11l-5.7-5.5 5.7-5.5Z" />
    </svg>
  );
}

function PostmanLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" fill="#FF6C37" />
      <path fill="#FFFFFF" d="M15.8 8.2 10 11.7l2.3 2.3 3.5-5.8Zm-6.6 5.2-1.8 3.2 3.2-1.8-1.4-1.4Z" />
    </svg>
  );
}

function NestJsLogo() {
  return <BadgeGlyph bg="#E0234E" label="NS" fontSize={8.5} />;
}

export function TechLogo({
  name,
  fallbackIcon,
}: {
  name: string;
  fallbackIcon?: string | null;
}) {
  const key = name.toLowerCase();

  if (key.includes('react native') || key === 'react.js' || key === 'react') {
    return <ReactLogo className="h-5 w-5" />;
  }
  if (key.includes('next.js') || key.includes('nextjs')) {
    return <NextJsLogo className="h-5 w-5" />;
  }
  if (key.includes('typescript')) {
    return <BadgeGlyph bg="#3178C6" label="TS" />;
  }
  if (key.includes('javascript')) {
    return <BadgeGlyph bg="#F7DF1E" fg="#0F172A" label="JS" />;
  }
  if (key.includes('html5') || key === 'html') {
    return <Html5Logo className="h-5 w-5" />;
  }
  if (key.includes('css3') || key === 'css') {
    return <Css3Logo className="h-5 w-5" />;
  }
  if (key.includes('tailwind')) {
    return <TailwindLogo className="h-5 w-5" />;
  }
  if (key.includes('bootstrap')) {
    return <BadgeGlyph bg="#7952B3" label="B" fontSize={12} />;
  }
  if (key.includes('jquery')) {
    return <BadgeGlyph bg="#0769AD" label="jQ" fontSize={9.5} />;
  }
  if (key.includes('ajax')) {
    return <BadgeGlyph bg="#0284C7" label="AX" fontSize={8.5} />;
  }
  if (key.includes('shadcn')) {
    return <BadgeGlyph bg="#0F172A" label="UI" fontSize={9} />;
  }
  if (key.includes('framer motion') || key.includes('motion')) {
    return <BadgeGlyph bg="#9333EA" label="FM" fontSize={8.5} />;
  }
  if (key.includes('tanstack')) {
    return <BadgeGlyph bg="#EF4444" label="TQ" fontSize={8.5} />;
  }
  if (key.includes('react hook form')) {
    return <BadgeGlyph bg="#EC5990" label="HF" fontSize={8.5} />;
  }
  if (key === 'zod') {
    return <BadgeGlyph bg="#2563EB" label="Z" fontSize={11} />;
  }
  if (key.includes('node.js') || key === 'nodejs') {
    return <NodeJsLogo className="h-5 w-5" />;
  }
  if (key.includes('express')) {
    return <BadgeGlyph bg="#1E293B" label="EX" fontSize={8.5} />;
  }
  if (key.includes('nestjs')) {
    return <NestJsLogo />;
  }
  if (key === 'php' || key.includes('core php')) {
    return <BadgeGlyph bg="#777BB4" label="PHP" fontSize={7.8} />;
  }
  if (key.includes('laravel')) {
    return <LaravelLogo className="h-5 w-5" />;
  }
  if (key.includes('codeigniter')) {
    return <BadgeGlyph bg="#EE4323" label="CI" fontSize={9.5} />;
  }
  if (key.includes('supabase')) {
    return <SupabaseLogo className="h-5 w-5" />;
  }
  if (key.includes('postgresql') || key.includes('postgres')) {
    return <PostgresLogo className="h-5 w-5" />;
  }
  if (key.includes('mysql')) {
    return <BadgeGlyph bg="#00758F" label="SQL" fontSize={7.8} />;
  }
  if (key === 'sql' || key.includes('sql query')) {
    return <BadgeGlyph bg="#0EA5E9" label="SQL" fontSize={7.8} />;
  }
  if (key.includes('flutter')) {
    return <FlutterLogo className="h-5 w-5" />;
  }
  if (key === 'dart') {
    return <DartLogo className="h-5 w-5" />;
  }
  if (key.includes('vercel')) {
    return <VercelLogo className="h-4 w-4 text-[var(--text-primary)]" />;
  }
  if (key.includes('netlify')) {
    return <NetlifyLogo className="h-5 w-5" />;
  }
  if (key === 'git') {
    return <GitLogo className="h-5 w-5" />;
  }
  if (key.includes('github')) {
    return <GitHubBrandIcon className="h-5 w-5 text-[var(--text-primary)]" />;
  }
  if (key.includes('vs code') || key.includes('visual studio code')) {
    return <VSCodeLogo className="h-5 w-5" />;
  }
  if (key.includes('postman')) {
    return <PostmanLogo className="h-5 w-5" />;
  }
  if (key === 'npm') {
    return <BadgeGlyph bg="#CB3837" label="npm" fontSize={7.5} />;
  }
  if (key.includes('chrome devtools')) {
    return <BadgeGlyph bg="#4285F4" label="DEV" fontSize={7.5} />;
  }
  if (key.includes('figma')) {
    return <FigmaBrandIcon className="h-5 w-5 text-[var(--text-primary)]" />;
  }
  if (key === 'jwt') {
    return <BadgeGlyph bg="#D63AFF" label="JWT" fontSize={7.5} />;
  }
  if (key.includes('oauth')) {
    return <BadgeGlyph bg="#0F172A" label="OA" fontSize={8.5} />;
  }
  if (key === 'json') {
    return <BadgeGlyph bg="#334155" label="{}" fontSize={10} />;
  }

  return <DynamicIcon name={fallbackIcon} className="h-5 w-5 text-[var(--accent-primary)]" />;
}
