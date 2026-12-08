import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'corrections.txt: what actually works when AI gets your business wrong';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#faf9f6',
        }}
      >
        <div style={{ width: 14, height: '100%', background: '#a42b22', display: 'flex' }} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px 72px',
            flex: 1,
          }}
        >
          <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, color: '#a42b22', fontWeight: 600 }}>
            FREE GUIDES · FIX IT · REPORT IT · CHECK AGAIN
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 66,
              lineHeight: 1.12,
              color: '#171512',
              fontWeight: 700,
              maxWidth: 1000,
            }}
          >
            AI saying something wrong about your business? Here is what actually works.
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', fontSize: 30, color: '#171512', fontWeight: 700 }}>
              corrections<span style={{ color: '#a42b22' }}>.txt</span>
            </div>
            <div style={{ display: 'flex', fontSize: 22, color: '#5c5751' }}>
              The Public Corrections Protocol · Invented by Pierre Subeh
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
