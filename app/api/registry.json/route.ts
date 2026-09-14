import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const rows = await sql()`
    SELECT domain, record_id, observed_claim, status, category, correction, evidence, engines,
           effective_date, expires_on, source_url, verified, created_at
    FROM corrections_records
    WHERE verified = true
    ORDER BY created_at DESC
    LIMIT 500
  `;
  return NextResponse.json({
    title: 'corrections.txt public registry',
    description:
      'Formal, evidenced corrections filed by organizations against false or outdated claims made about them by AI systems. Published under CORRECTIONS/1.0.',
    spec: 'https://correctionstxt.vercel.app/spec',
    home: 'https://correctionstxt.vercel.app',
    license: 'CC0 public domain',
    updated: new Date().toISOString(),
    count: rows.length,
    records: rows,
  });
}
