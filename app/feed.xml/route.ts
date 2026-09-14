import { sql } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export async function GET() {
  const rows = (await sql()`
    SELECT domain, record_id, observed_claim, status, correction, effective_date, created_at
    FROM corrections_records
    WHERE verified = true
    ORDER BY created_at DESC
    LIMIT 100
  `) as { domain: string; record_id: string; observed_claim: string; status: string; correction: string; effective_date: string; created_at: string }[];

  const items = rows
    .map(
      (r) => `    <item>
      <title>${esc(`${r.domain} corrects: ${r.observed_claim.slice(0, 90)}`)}</title>
      <link>https://${esc(r.domain)}/corrections#${esc(r.record_id)}</link>
      <guid isPermaLink="false">${esc(`${r.domain}:${r.record_id}`)}</guid>
      <pubDate>${new Date(r.created_at).toUTCString()}</pubDate>
      <description>${esc(`Status: ${r.status}. Correction: ${r.correction}`)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>corrections.txt public registry</title>
    <link>https://correctionstxt.vercel.app/registry</link>
    <description>Formal corrections filed by organizations against false or outdated claims made about them by AI systems. CORRECTIONS/1.0.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
