import { sql } from '@/lib/db';

export const revalidate = 60;

async function latestRecords() {
  try {
    const rows = await sql()`
      SELECT domain, record_id, observed_claim, status, correction, effective_date, verified
      FROM corrections_records
      WHERE verified = true
      ORDER BY created_at DESC
      LIMIT 4
    `;
    return rows as {
      domain: string;
      record_id: string;
      observed_claim: string;
      status: string;
      correction: string;
      effective_date: string;
      verified: boolean;
    }[];
  } catch {
    return [];
  }
}

const SAMPLE = `{
  "version": "1.0",
  "publisher": {
    "name": "Harbor Point Clinic",
    "domain": "harborpointclinic.com"
  },
  "updated": "2026-07-30T09:00:00Z",
  "records": [
    {
      "id": "cr-2026-001",
      "observed_claim": "Harbor Point Clinic permanently closed in 2025",
      "status": "false",
      "category": "existence",
      "correction": "Harbor Point Clinic is open. We moved to 410 Marina Way in March 2025 and see patients Monday through Saturday.",
      "evidence": ["https://harborpointclinic.com/visit"],
      "engines": [{ "name": "chatgpt", "observed_on": "2026-07-12" }],
      "effective_date": "2026-07-14"
    }
  ]
}`;

const FAQS = [
  {
    q: 'What is corrections.txt?',
    a: 'corrections.txt is an open standard, CORRECTIONS/1.0, that gives any organization a formal, machine readable corrections desk for false or outdated claims made about it by AI systems. A publisher posts a human readable corrections page at /corrections and a structured file at the well known location /.well-known/corrections.json on its own domain, then optionally files each record on the public registry. The specification is free to implement without permission or fee.',
  },
  {
    q: 'Do AI engines actually read it?',
    a: 'No engine has committed to reading corrections.txt, and the standard does not pretend otherwise. It is built to work without cooperation: the corrections page is a crawlable retrieval target for the exact query that produced the error, each record carries ClaimReview structured data, an established vocabulary engines already ingest for fact checks, and the registry pings IndexNow so engines that honor it recrawl the page promptly. The whole design assumes nobody agreed to help.',
  },
  {
    q: 'Can I correct a bad review or an allegation?',
    a: 'No. A CORRECTIONS/1.0 record may only correct an objectively verifiable fact: existence, hours, pricing, policies, recalls, leadership, locations, products, or contact details. Records that dispute opinions, reviews, editorial characterizations, or third party allegations are invalid by definition, and the validator rejects them. That scope constraint is what keeps the record credible.',
  },
  {
    q: 'What does it cost?',
    a: 'Nothing, ever. The specification is published under CC BY 4.0 and is free to implement, extend, and republish without permission or fee. The validator, the wizard, and the public registry are free to use, and registry data is dedicated to the public domain.',
  },
  {
    q: 'How do I start?',
    a: 'Use the wizard. Fill in what the AI said and what is true, and it produces everything the standard requires: a valid corrections.json, a ready to publish corrections page with structured data, and a registry submission. Most publishers are done in about ten minutes.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default async function Home() {
  const records = await latestRecords();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="hero">
        <div className="wrap">
          <span className="kicker">An open standard for the AI mediated web</span>
          <h1 className="display">
            Newspapers have run corrections for two centuries. The AI answering questions about you has none.
          </h1>
          <p className="lede">
            AI engines answer billions of questions about organizations every day, and some of those answers are
            wrong: closed businesses that are open, recalled products that were never recalled, prices from three
            years ago. corrections.txt gives every organization a formal, machine readable corrections desk.
            Publish the false claim, the correction, and the evidence, where engines, agents, and journalists can
            read it.
          </p>
          <div className="btn-row">
            <a className="btn primary" href="/wizard">
              File your first correction
            </a>
            <a className="btn" href="/spec">
              Read the specification
            </a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">The problem</span>
          <h2 className="section-title">
            When an AI is wrong about you, there is currently no formal way to say so.
          </h2>
          <div className="colrule-3">
            <div className="col">
              <span className="num">01</span>
              <h3>Errors with consequences</h3>
              <p>
                A single hallucinated sentence, that you closed, that you were recalled, that you charge double,
                repeats across millions of AI answers and quietly costs you customers who never call to check.
              </p>
            </div>
            <div className="col">
              <span className="num">02</span>
              <h3>No corrections portal exists</h3>
              <p>
                No major AI provider operates a portal where an organization can formally correct what the model
                says about it. The only recourse today is a thumbs down button and hope.
              </p>
            </div>
            <div className="col">
              <span className="num">03</span>
              <h3>Hope is not a protocol</h3>
              <p className="endmark">
                The standard advice is to update your website and wait. A correction that is not published in a
                standard place, in a standard format, with evidence, is invisible to the systems that made the error.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">The standard</span>
          <h2 className="section-title">One page, one file, one registry entry. Ten minutes.</h2>
          <div className="two-col" style={{ marginTop: 44 }}>
            <div className="steps">
              <div className="step">
                <span className="num">Step 1</span>
                <h3>Write the record</h3>
                <p>
                  The wizard turns a wrong AI answer into a valid correction record: the observed claim, its
                  status, your canonical correction in 280 characters, and evidence URLs. Only objectively
                  verifiable facts are allowed. Opinions and disputes are rejected by design.
                </p>
              </div>
              <div className="step">
                <span className="num">Step 2</span>
                <h3>Publish the desk</h3>
                <p>
                  You publish a human readable /corrections page with ClaimReview structured data that engines
                  already parse, plus a corrections.json file at a well known location for agents and crawlers.
                </p>
              </div>
              <div className="step">
                <span className="num">Step 3</span>
                <h3>Enter the public record</h3>
                <p>
                  Your record joins the public Corrections Registry: one open feed of everything AI systems are
                  getting wrong about organizations, mined by journalists and re-crawled by engines.
                </p>
              </div>
            </div>
            <div>
              <pre className="code">{SAMPLE}</pre>
              <p className="endmark" style={{ fontFamily: 'var(--serif)', fontSize: 15, color: 'var(--ink-faint)', marginTop: 14 }}>
                A complete corrections.json with one record. The validator enforces every rule in the spec,
                including the 280 character limit that keeps corrections quotable verbatim.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">Why it works</span>
          <h2 className="section-title">Built to be read by machines that never agreed to read it.</h2>
          <div className="colrule-3">
            <div className="col">
              <span className="num">Retrieval</span>
              <h3>The page is the payload</h3>
              <p>
                Answer engines are retrieval based and freshness biased. A page that names the false claim and
                corrects it is the highest precision retrieval target for the exact query that produced the error.
                The false claim itself is wrapped in data-nosnippet so it cannot be quoted without the correction.
              </p>
            </div>
            <div className="col">
              <span className="num">Markup</span>
              <h3>ClaimReview, inherited</h3>
              <p>
                Each record renders as ClaimReview structured data, a vocabulary engines already ingest for fact
                checks. corrections.txt inherits an existing ingestion path instead of waiting for a new one.
              </p>
            </div>
            <div className="col">
              <span className="num">Signals</span>
              <h3>Pings, feeds, and the registry</h3>
              <p className="endmark">
                Every new record triggers an IndexNow ping, lands in the registry JSON and RSS feeds, and is
                served through an open API that any agent can query. Publication and consumption ship together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">Guardrails</span>
          <h2 className="section-title">Strict by design, so the record stays credible.</h2>
          <div className="colrule-2">
            <div className="col">
              <h3>Only verifiable categories</h3>
              <p>
                Existence, hours, pricing, policies, recalls, leadership, locations, products, contact details.
                A conforming validator rejects records that dispute opinions, reviews, or third party allegations.
                The standard corrects facts. It does not launder reputations.
              </p>
            </div>
            <div className="col">
              <h3>Evidence is mandatory</h3>
              <p className="endmark">
                Every record must cite at least one URL proving the correct fact. Every correction is dated,
                stable at a permanent ID, and publicly logged in the registry. A correction you cannot evidence
                is a correction you cannot file.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">For the record</span>
          <h2 className="section-title">Questions editors ask</h2>
          <div className="faq">
            {FAQS.map((f, i) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p className={i === FAQS.length - 1 ? 'endmark' : undefined}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">The public record</span>
          <h2 className="section-title">Latest corrections on the registry</h2>
          <div style={{ marginTop: 40, maxWidth: 800 }}>
            {records.length === 0 ? (
              <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)' }}>
                The registry opened today. The first corrections are being filed now. Yours can be among the
                founding records: <a href="/wizard" style={{ color: 'var(--accent)' }}>file a correction</a>.
              </p>
            ) : (
              records.map((r) => (
                <article className="notice" key={`${r.domain}-${r.record_id}`}>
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
                    {r.verified ? <span className="st-verified">verified</span> : null}
                    <span>effective {new Date(r.effective_date).toISOString().slice(0, 10)}</span>
                  </div>
                </article>
              ))
            )}
          </div>
          <div className="btn-row">
            <a className="btn" href="/registry">
              Browse the full registry
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: '48px 0 64px' }}>
        <div className="wrap">
          <div className="machines">
            <p className="line">
              <span className="lbl">For machines</span>
              <a href="/llms.txt">/llms.txt</a>
              <a href="/openapi.json">/openapi.json</a>
              <a href="/api/registry.json">/api/registry.json</a>
            </p>
            <p className="line">
              <span className="lbl">MCP</span>
              <a href="https://firstpartytruth.vercel.app/agents">firstpartytruth.vercel.app/api/mcp</a>
              <span>Agents are first class visitors here. The whole desk is readable without asking.</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
