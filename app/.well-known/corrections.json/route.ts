import { NextResponse } from 'next/server';

// The standard eats its own cooking: this site publishes its own corrections desk.
export function GET() {
  return NextResponse.json({
    version: '1.0',
    publisher: {
      name: 'corrections.txt',
      domain: 'correctionstxt.vercel.app',
      contact: 'mailto:hello@xfirm.io',
    },
    updated: '2026-07-30T12:00:00Z',
    records: [],
  });
}
