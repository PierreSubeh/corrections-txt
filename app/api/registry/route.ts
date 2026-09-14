import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { validateRecord, type CorrectionRecord } from '@/lib/spec';
import { pingIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';

const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

async function verifyOnDomain(domain: string, recordId: string): Promise<{ verified: boolean; sourceUrl: string | null }> {
  const candidates = [
    `https://${domain}/.well-known/corrections.json`,
    `https://${domain}/corrections.json`,
  ];
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(6000),
        headers: { 'User-Agent': 'corrections.txt registry verifier (+https://correctionstxt.vercel.app)' },
      });
      if (!res.ok) continue;
      const data = (await res.json()) as { records?: { id?: string }[] };
      if (Array.isArray(data.records) && data.records.some((r) => r?.id === recordId)) {
        return { verified: true, sourceUrl: url };
      }
    } catch {
      // try next candidate
    }
  }
  return { verified: false, sourceUrl: null };
}

export async function POST(req: NextRequest) {
  let body: { publisher?: { name?: string; domain?: string }; record?: CorrectionRecord };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Body must be JSON.' }, { status: 400 });
  }

  const domain = body.publisher?.domain?.toLowerCase().trim();
  const name = body.publisher?.name?.trim();
  const record = body.record;

  if (!domain || !DOMAIN_PATTERN.test(domain)) {
    return NextResponse.json({ error: 'publisher.domain must be a bare domain (example.com).' }, { status: 400 });
  }
  if (!name) {
    return NextResponse.json({ error: 'publisher.name is required.' }, { status: 400 });
  }
  if (!record) {
    return NextResponse.json({ error: 'record is required.' }, { status: 400 });
  }

  const issues = validateRecord(record, 'record').filter((i) => i.severity === 'error');
  if (issues.length > 0) {
    return NextResponse.json(
      { error: `Record does not conform to CORRECTIONS/1.0: ${issues.map((i) => `${i.path}: ${i.message}`).join(' ')}` },
      { status: 422 }
    );
  }

  // Rate limit per domain: max 20 records
  const countRows = await sql()`SELECT count(*)::int AS n FROM corrections_records WHERE domain = ${domain}`;
  if ((countRows[0] as { n: number }).n >= 20) {
    return NextResponse.json({ error: 'Registry limit reached for this domain (20 records).' }, { status: 429 });
  }

  const { verified, sourceUrl } = await verifyOnDomain(domain, record.id);

  await sql()`
    INSERT INTO corrections_records
      (domain, record_id, observed_claim, status, correction, category, evidence, engines, observed_on, effective_date, expires_on, source_url, verified)
    VALUES
      (${domain}, ${record.id}, ${record.observed_claim}, ${record.status}, ${record.correction},
       ${record.category}, ${JSON.stringify(record.evidence)}, ${JSON.stringify(record.engines || [])},
       ${record.engines?.[0]?.observed_on || null}, ${record.effective_date}, ${record.expires_on || null},
       ${sourceUrl}, ${verified})
    ON CONFLICT (domain, record_id) DO UPDATE SET
      observed_claim = EXCLUDED.observed_claim,
      status = EXCLUDED.status,
      correction = EXCLUDED.correction,
      category = EXCLUDED.category,
      evidence = EXCLUDED.evidence,
      engines = EXCLUDED.engines,
      effective_date = EXCLUDED.effective_date,
      expires_on = EXCLUDED.expires_on,
      source_url = EXCLUDED.source_url,
      verified = EXCLUDED.verified
  `;

  if (verified) {
    pingIndexNow([`${SITE_URL}/registry`, `${SITE_URL}/api/registry.json`, `${SITE_URL}/feed.xml`]);
  }

  return NextResponse.json({ ok: true, verified, domain, record_id: record.id });
}

export async function GET() {
  const rows = await sql()`
    SELECT domain, record_id, observed_claim, status, category, correction, evidence, engines,
           effective_date, expires_on, source_url, verified, created_at
    FROM corrections_records
    WHERE verified = true
    ORDER BY created_at DESC
    LIMIT 200
  `;
  return NextResponse.json({
    registry: 'corrections.txt public registry',
    spec: 'https://correctionstxt.vercel.app/spec',
    license: 'CC0 public domain',
    count: rows.length,
    records: rows,
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
