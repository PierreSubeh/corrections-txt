import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import { sql } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Public Registry',
  description:
    'The public record of what AI systems are getting wrong about organizations: every correction filed under CORRECTIONS/1.0, with evidence, open data, public domain.',
};

export const revalidate = 60;

interface Row {
  domain: string;
  record_id: string;
  observed_claim: string;
  status: string;
  category: string;
  correction: string;
  evidence: string[];
  engines: { name: string; observed_on?: string }[];
  effective_date: string;
  verified: boolean;
  created_at: string;
}


const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'corrections.txt public registry',
  description: 'Formal, evidenced, domain verified corrections filed by organizations against false or outdated claims made about them by AI systems. CC0 public domain.',
  license: 'https://creativecommons.org/publicdomain/zero/1.0/',
  creator: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
  distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/api/registry.json` }, { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/feed.xml` }],
};

export default async function RegistryPage() {
  let rows: Row[] = [];
  try {
    rows = (await sql()`
      SELECT domain, record_id, observed_claim, status, category, correction, evidence, engines,
             effective_date, verified, created_at
      FROM corrections_records
      WHERE verified = true
      ORDER BY created_at DESC
      LIMIT 200
    `) as unknown as Row[];
  } catch {
    rows = [];
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
      <section className="hero" style={{ padding: '0 0 56px' }}>
        <div className="wrap">
          <div className="folio">Registry · corrections.txt · The Public Record</div>
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.4vw, 52px)' }}>
            The public record of what AI gets wrong about organizations.
          </h1>
          <p className="lede">
            Every record below is a formal correction filed by an organization about itself, validated against
            CORRECTIONS/1.0, with mandatory evidence. Verified records were confirmed live on the publisher's own
            domain. The registry is open data, public domain, and republished as{' '}
            <a href="/api/registry.json" style={{ color: 'var(--accent)' }}>JSON</a> and{' '}
            <a href="/feed.xml" style={{ color: 'var(--accent)' }}>RSS</a>.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <p className="stat-mono" style={{ marginBottom: 18 }}>
            {rows.length} record{rows.length === 1 ? '' : 's'} on the registry
          </p>
          {rows.length === 0 ? (
            <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)' }}>
              No verified corrections are listed yet. A record appears once its corrections.json is confirmed live on
              the publisher&rsquo;s own domain. <a href="/wizard" style={{ color: 'var(--accent)' }}>File a correction.</a>
            </p>
          ) : (
            <div style={{ maxWidth: 820 }}>
              {rows.map((r) => (
                <article className="notice" key={`${r.domain}-${r.record_id}`} id={`${r.domain}-${r.record_id}`}>
                  <div className="notice-head">
                    <span className="tag">Correction</span>
                    <span className="rid">{r.domain} · {r.record_id}</span>
                  </div>
                  <p className="notice-claim" data-nosnippet>
                    Observed: <span className="struck">{r.observed_claim}</span>
                  </p>
                  <p className="notice-correction">{r.correction}</p>
                  <div className="notice-dateline">
                    <span className={r.status === 'false' ? 'st-false' : undefined}>{r.status}</span>
                    <span>{r.category}</span>
                    {r.verified ? <span className="st-verified">verified on domain</span> : <span>pending verification</span>}
                    <span>{new Date(r.created_at).toISOString().slice(0, 10)}</span>
                    {Array.isArray(r.evidence) && r.evidence.length > 0
                      ? r.evidence.map((u, i) => (
                          <a key={i} href={u} rel="nofollow noopener">
                            evidence {i + 1}
                          </a>
                        ))
                      : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
