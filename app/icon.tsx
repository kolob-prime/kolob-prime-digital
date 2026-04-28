import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#070A12',
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 6,
            background: 'linear-gradient(135deg, #00E5FF 0%, #7C3AED 100%)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 6,
              top: 6,
              width: 20,
              height: 20,
              borderRadius: 4,
              background: '#070A12',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 11,
              top: 11,
              width: 10,
              height: 10,
              borderRadius: 4,
              background: 'linear-gradient(135deg, #00E5FF 0%, #7C3AED 100%)',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
