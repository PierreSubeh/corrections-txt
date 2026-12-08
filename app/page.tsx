import type { Metadata } from 'next';
import { sql } from '@/lib/db';
import { SITE_URL } from '@/lib/site';
import { FIX_PAGES, REPORT_PAGES, TOOL_PAGES, LAST_CHECKED } from '@/lib/guides';
import { IndexCards, ld } from '@/app/_components/guide';

export const revalidate = 60;

const HOME_TITLE = 'Wrong Business Info in Google AI Overviews, ChatGPT or Maps? Free Guides and Tools';
const HOME_DESCRIPTION =
  'Free, independent guides for business owners when Google AI Overviews, Gemini, ChatGPT, Copilot or Maps get your business wrong: what to fix first, how to report it, and what to expect.';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: 'corrections.txt',
    type: 'website',
  },
};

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

const OWNER_FAQS = [
  {
    q: 'Can I make Google or ChatGPT change what it says about my business?',
    a: 'Not directly. No AI company lets a business edit its answers. Each product has a way to report a wrong answer, and you can correct the listings and web pages those answers are built from. None of them promise a fix or publish a timeline.',
  },
  {
    q: 'What should I fix first?',
    a: 'The sources. Correct your Google Business Profile, Bing Places and Apple Business listings, make your website state the same facts, and ask other sites that carry wrong details to update them. Then report any answer that is still wrong, with one link as evidence.',
  },
  {
    q: 'Is corrections.txt connected to Google, OpenAI or Microsoft?',
    a: 'No. It is an independent, free project. The guides link to each company’s own help pages, which were checked in December 2026, and those pages are the authority if anything has changed.',
  },
];

const STANDARD_FAQS = [
  {
    q: 'What is corrections.txt?',
    a: 'corrections.txt is an open standard, CORRECTIONS/1.0, that gives any organization a formal, machine readable corrections desk for false or outdated claims made about it by AI systems. A publisher posts a human readable corrections page at /corrections and a structured file at the well known location /.well-known/corrections.json on its own domain, then optionally files each record on the public registry. The specification is free to implement without permission or fee.',
  },
  {
    q: 'Do AI engines actually read it?',
    a: 'No. No engine has committed to reading corrections.txt, and the specification does not pretend otherwise. It is built to work without cooperation: the corrections page is an ordinary crawlable page that states the correct fact for anyone searching the error. Records can also carry ClaimReview structured data, but Google is phasing ClaimReview out of Search results, so treat it as a bonus rather than a delivery route. When a verified record is added, the registry pings IndexNow for its own registry pages and feeds; publishers who want their own corrections page recrawled can request that for their own domain, for example in Search Console.',
  },
  {
    q: 'Can I correct a bad review or an allegation?',
    a: 'No. A CORRECTIONS/1.0 record may only correct an objectively verifiable fact: existence, hours, pricing, policies, recalls, leadership, locations, products, or contact details. Records that dispute opinions, reviews, editorial characterizations, or third party allegations are invalid by definition, and the validator rejects them. That scope constraint is what keeps the record credible.',
  },
  {
    q: 'How do I start?',
    a: 'Use the wizard. Fill in what the AI said and what is true, and it produces everything CORRECTIONS/1.0 requires: a valid corrections.json, a ready to publish corrections page with structured data, and a registry submission. It is free, and it runs in your browser until you choose to submit.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [...OWNER_FAQS, ...STANDARD_FAQS].map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div className="faq-item" key={f.q}>
          <h3>{f.q}</h3>
          <p className={i === faqs.length - 1 ? 'endmark' : undefined}>{f.a}</p>
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const records = await latestRecords();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(faqJsonLd) }} />
      <section className="hero">
        <div className="wrap">
          <span className="kicker">Free, independent guides · Last checked {LAST_CHECKED}</span>
          <h1 className="display">AI saying something wrong about your business? Here is what actually works.</h1>
          <p className="lede">
            Google AI Overviews, Gemini, ChatGPT, Copilot and the map apps sometimes get a business wrong: shown as
            closed, mixed up with a competitor, listed with an old phone number. You cannot edit those answers. You can
            fix what they are built from, report them with evidence, and check again. These guides show how, engine by
            engine.
          </p>
          <div className="btn-row">
            <a className="btn primary" href="/fix">
              Find your fix
            </a>
            <a className="btn" href="/report">
              Report guides
            </a>
            <a className="btn" href="/tools">
              Free tools
            </a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">The honest answer</span>
          <h2 className="section-title">A report is an input, not an override.</h2>
          <div className="colrule-3">
            <div className="col">
              <span className="num">01</span>
              <h3>Nobody can edit the answer</h3>
              <p>
                No AI company lets you edit what it says about you. Each has a report channel, and none promise a fix.
                Anyone selling guaranteed removal is selling something they do not control.
              </p>
            </div>
            <div className="col">
              <span className="num">02</span>
              <h3>Answers copy their sources</h3>
              <p>
                Most wrong answers trace back to a listing, a directory, an old page or a business with a similar name.
                Correct those, and the engines have the right fact to find.
              </p>
            </div>
            <div className="col">
              <span className="num">03</span>
              <h3>Report precisely, then check</h3>
              <p className="endmark">
                One error, the correct fact, one link as proof, sent from the wrong answer itself. Then ask the same
                question weekly and keep a dated log.
              </p>
            </div>
          </div>
          <p className="lede" style={{ marginTop: 40 }}>
            Then make it part of the record. A report leaves no public trace; a correction on your own site does.{' '}
            <a href="#standard">corrections.txt</a> is an open standard for publishing one.
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">Start from what is wrong</span>
          <h2 className="section-title">The problems owners bring to the desk.</h2>
          <IndexCards paths={FIX_PAGES.map((p) => p.path)} />
          <div className="btn-row">
            <a className="btn" href="/fix#diagnose">
              Use the two question diagnostic
            </a>
            <a className="btn" href="/examples">
              Read real examples
            </a>
            <a className="btn" href="/guides/ai-reputation-management">
              AI reputation management guide
            </a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">Report guides</span>
          <h2 className="section-title">Where the report button is, engine by engine.</h2>
          <IndexCards paths={REPORT_PAGES.map((p) => p.path)} />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">Free tools</span>
          <h2 className="section-title">Do the paperwork in minutes, in your browser.</h2>
          <IndexCards paths={TOOL_PAGES.map((p) => p.path)} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">For owners</span>
          <h2 className="section-title">Questions owners ask</h2>
          <FaqList faqs={OWNER_FAQS} />
        </div>
      </section>

      <section className="band tint" id="standard">
        <div className="wrap">
          <span className="section-label">Make it part of the record</span>
          <h2 className="section-title">corrections.txt, an open standard for publishing a correction.</h2>
          <p className="lede">
            Newspapers have long printed corrections. CORRECTIONS/1.0 gives any organization the same formal instrument
            on its own website: the false claim, the correction and the evidence, in a predictable place and format
            that people, agents and crawlers can read. No AI engine has committed to reading it. It is an open proposal
            that makes a correction public, dated and machine readable, whoever reads it.
          </p>
          <div className="two-col" style={{ marginTop: 44 }}>
            <div className="steps">
              <div className="step">
                <span className="num">Step 1</span>
                <h3>Write the record</h3>
                <p>
                  The wizard turns a wrong AI answer into a valid correction record: the observed claim, its status,
                  your canonical correction in 280 characters, and evidence URLs. Only objectively verifiable facts are
                  allowed. Opinions and disputes are rejected by design.
                </p>
              </div>
              <div className="step">
                <span className="num">Step 2</span>
                <h3>Publish the desk</h3>
                <p>
                  You publish a human readable /corrections page that leads with the correct fact, plus a
                  corrections.json file at a well known location for agents and crawlers.
                </p>
              </div>
              <div className="step">
                <span className="num">Step 3</span>
                <h3>Enter the public record</h3>
                <p>
                  Your record joins the public Corrections Registry once it is verified on your domain: an open feed,
                  published as JSON and RSS, that anyone can read.
                </p>
              </div>
            </div>
            <div>
              <pre className="code">{SAMPLE}</pre>
              <p className="endmark" style={{ fontFamily: 'var(--serif)', fontSize: 15, color: 'var(--ink-faint)', marginTop: 14 }}>
                A complete corrections.json with one record, for a fictional clinic. The validator enforces every rule
                in the spec, including the 280 character limit that keeps corrections quotable verbatim.
              </p>
            </div>
          </div>
          <div className="btn-row">
            <a className="btn primary" href="/wizard">
              File a correction
            </a>
            <a className="btn" href="/spec">
              Read the specification
            </a>
            <a className="btn" href="/validator">
              Validate a file
            </a>
            <a className="btn" href="/registry">
              Browse the registry
            </a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">How corrections.txt is built</span>
          <h2 className="section-title">Designed to work without anyone agreeing to read it.</h2>
          <div className="colrule-3">
            <div className="col">
              <span className="num">Retrieval</span>
              <h3>The page is the payload</h3>
              <p>
                Engines that search the web before answering can find an ordinary page. A corrections page states the
                correct fact first and quotes the false claim second, inside data-nosnippet, so a search snippet does
                not repeat the error on its own.
              </p>
            </div>
            <div className="col">
              <span className="num">Markup</span>
              <h3>Structured, with honest limits</h3>
              <p>
                Records can render ClaimReview structured data. Google is phasing ClaimReview out of Search results,
                though it remains in the Fact Check Explorer, so the plain page and the JSON file do the real work.
              </p>
            </div>
            <div className="col">
              <span className="num">Signals</span>
              <h3>Feeds and an open API</h3>
              <p className="endmark">
                Verified records land in the registry JSON and RSS feeds, and the registry pings IndexNow for its own
                pages. The same data is served through an open API that any agent can query.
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
                Existence, hours, pricing, policies, recalls, leadership, locations, products, contact details. A
                conforming validator rejects records that dispute opinions, reviews, or third party allegations.
                corrections.txt corrects facts. It does not launder reputations.
              </p>
            </div>
            <div className="col">
              <h3>Evidence is mandatory</h3>
              <p className="endmark">
                Every record must cite at least one URL proving the correct fact. Every correction is dated, stable at a
                permanent ID, and publicly logged in the registry. A correction you cannot evidence is a correction you
                cannot file.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">For the record</span>
          <h2 className="section-title">Questions about corrections.txt</h2>
          <FaqList faqs={STANDARD_FAQS} />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">The public record</span>
          <h2 className="section-title">Latest corrections on the registry</h2>
          <div style={{ marginTop: 40, maxWidth: 800 }}>
            {records.length === 0 ? (
              <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)' }}>
                No verified corrections are listed yet. A record appears here once its corrections.json is confirmed
                live on the publisher&rsquo;s own domain.{' '}
                <a href="/wizard" style={{ color: 'var(--accent)' }}>
                  File a correction
                </a>
                .
              </p>
            ) : (
              records.map((r) => (
                <article className="notice" key={`${r.domain}-${r.record_id}`}>
                  <div className="notice-head">
                    <span className="tag">Correction</span>
                    <span className="rid">
                      {r.domain} · {r.record_id}
                    </span>
                  </div>
                  <p className="notice-correction">{r.correction}</p>
                  <p className="notice-claim" data-nosnippet>
                    Previously stated by AI systems: <span className="struck">{r.observed_claim}</span>
                  </p>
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
