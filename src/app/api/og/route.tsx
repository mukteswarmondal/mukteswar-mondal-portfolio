import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const title =
    request.nextUrl.searchParams.get('title')?.slice(0, 120) ||
    'Mukteswar Mondal | Software Developer & Technology Entrepreneur';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#070b14',
          color: '#f8fafc',
          padding: '64px',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(59, 130, 246, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(34, 211, 238, 0.18), transparent 40%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              border: '1px solid rgba(59, 130, 246, 0.45)',
              background: '#111b2e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 700,
              color: '#3b82f6',
            }}
          >
            MM
          </div>
          <span style={{ fontSize: '22px', color: '#94a3b8' }}>Mukteswar Mondal</span>
        </div>

        <div
          style={{
            fontSize: '54px',
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: '980px',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px', color: '#94a3b8' }}>
          <span>Software Developer · Technology Entrepreneur · Digital Solutions</span>
          <span style={{ color: '#22d3ee' }}>Portfolio</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
