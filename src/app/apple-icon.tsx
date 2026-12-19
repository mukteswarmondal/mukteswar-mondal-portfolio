import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0D1424 0%, #070B14 100%)',
          borderRadius: '40px',
          border: '6px solid #3B82F6',
          color: '#F8FAFC',
          fontSize: '74px',
          fontWeight: 700,
          letterSpacing: '-0.05em',
        }}
      >
        MM
      </div>
    ),
    {
      ...size,
    }
  );
}
