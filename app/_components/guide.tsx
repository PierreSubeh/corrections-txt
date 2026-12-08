import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/site';
import {
  LAST_CHECKED,
  LAST_CHECKED_ISO,
  PUBLISHED_ISO,
  OFFICIAL,
  THREADS,
  SECTION_INDEX,
  pageMeta,
  type OfficialKey,
  type ThreadKey,
  type PageMeta,
} from '@/lib/guides';
import CopyButton from './copy-button';

export interface Faq {
  q: string;
  a: string;
}

/** Serialize JSON-LD safely for an inline script tag. */
export function ld(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function guideMetadata(path: string): Metadata {
  const m = pageMeta(path);
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: url },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      siteName: 'corrections.txt',
      type: m.section === 'tools' || path === '/fix' || path === '/report' ? 'website' : 'article',
    },
  };
}

const FOLIO: Record<PageMeta['section'], string> = {
  fix: 'Fix Desk',
  report: 'Reporting Desk',
  tools: 'Tool Desk',
  examples: 'Case Files',
  guides: 'Guides Desk',
};

function crumbsFor(m: PageMeta): { name: string; path: string }[] {
  const out = [{ name: 'Home', path: '/' }];
  const idx = SECTION_INDEX[m.section];
  if (idx.path !== m.path && m.section !== 'examples') out.push({ name: idx.label, path: idx.path });
  out.push({ name: m.short, path: m.path });
  return out;
}

export function breadcrumbJsonLd(m: PageMeta) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbsFor(m).map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

const PUBLISHER = { '@id': 'https://firstpartytruth.vercel.app/#org' };

export function articleJsonLd(m: PageMeta) {
  return {
    '@type': 'TechArticle',
    headline: m.h1.replace(/\.$/, ''),
    name: m.title,
    description: m.description,
    url: `${SITE_URL}${m.path}`,
    mainEntityOfPage: `${SITE_URL}${m.path}`,
    datePublished: PUBLISHED_ISO,
    dateModified: LAST_CHECKED_ISO,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: 'corrections.txt', url: SITE_URL },
    publisher: PUBLISHER,
  };
}

export function webAppJsonLd(m: PageMeta) {
  return {
    '@type': 'WebApplication',
    name: m.short.charAt(0).toUpperCase() + m.short.slice(1),
    description: m.description,
    url: `${SITE_URL}${m.path}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    datePublished: PUBLISHED_ISO,
    dateModified: LAST_CHECKED_ISO,
    publisher: PUBLISHER,
  };
}

export function Crumbs({ m }: { m: PageMeta }) {
  const items = crumbsFor(m);
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((c, i) =>
        i === items.length - 1 ? (
          <span key={c.path} aria-current="page">
            {c.name}
          </span>
        ) : (
          <span key={c.path}>
            <a href={c.path}>{c.name}</a>
            <span className="sep" aria-hidden="true">
              /
            </span>
          </span>
        )
      )}
    </nav>
  );
}

export function Byline() {
  return (
    <p className="spec-meta">
      Last checked {LAST_CHECKED} against each company&rsquo;s own help pages · An independent guide.
      corrections.txt is not affiliated with Google, OpenAI, Microsoft, Apple or Perplexity.
    </p>
  );
}

/**
 * The shell for every written guide: folio, breadcrumbs, H1, byline, body,
 * visible FAQ (mirrored in FAQPage JSON-LD), related links and sources.
 */
export function GuideArticle({
  path,
  lede,
  children,
  faqs,
  sources,
  threads,
  related,
  standard = true,
}: {
  path: string;
  lede: ReactNode;
  children: ReactNode;
  faqs?: Faq[];
  sources?: OfficialKey[];
  threads?: ThreadKey[];
  related?: string[];
  /** Show the note offering the corrections.txt standard. */
  standard?: boolean;
}) {
  const m = pageMeta(path);
  const graph: object[] = [articleJsonLd(m), breadcrumbJsonLd(m)];
  if (faqs && faqs.length) graph.push(faqJsonLd(faqs));
  return (
    <main className="spec-doc guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ '@context': 'https://schema.org', '@graph': graph }) }} />
      <div className="wrap-narrow">
        <div className="folio">
          {FOLIO[m.section]} · corrections.txt · {m.short}
        </div>
        <Crumbs m={m} />
        <h1>{m.h1}</h1>
        <p className="lede guide-lede">{lede}</p>
        <Byline />
        {children}
        {standard ? <StandardNote /> : null}
        {faqs && faqs.length ? <FaqSection faqs={faqs} /> : null}
        {related && related.length ? <Related paths={related} /> : null}
        {(sources && sources.length) || (threads && threads.length) ? (
          <Sources keys={sources || []} threads={threads || []} />
        ) : null}
      </div>
    </main>
  );
}

/**
 * Offers the open standard as the durable, public half of a correction.
 * Honest about status: no engine has committed to reading it.
 */
export function StandardNote() {
  return (
    <aside className="notice standard-note" aria-label="Publish the correction on your own site">
      <div className="notice-head">
        <span className="tag">Make it part of the record</span>
        <span className="rid">corrections.txt · an open standard</span>
      </div>
      <p className="notice-correction">
        A report goes to one company and leaves no public trace. A correction you publish on your own site stays
        there, dated and citable. corrections.txt is an open standard for doing that: a plain corrections page plus a
        machine readable file at /.well-known/corrections.json, with the wrong claim, the correct fact and your
        evidence. It covers verifiable facts such as hours, locations and contact details, not reviews or opinions.
        No AI engine has committed to reading it; it is an open proposal that makes a correction easy for people,
        crawlers and agents to find.
      </p>
      <div className="notice-dateline">
        <a href="/wizard">Write one with the wizard</a>
        <a href="/spec">Read the specification</a>
        <a href="/validator">Validate a file</a>
        <a href="/registry">Browse the registry</a>
      </div>
    </aside>
  );
}

export function FaqSection({ faqs, title = 'Questions owners ask' }: { faqs: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq">{title}</h2>
      <div className="faq guide-faq">
        {faqs.map((f, i) => (
          <div className="faq-item" key={f.q}>
            <h3>{f.q}</h3>
            <p className={i === faqs.length - 1 ? 'endmark' : undefined}>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Related({ paths, title = 'Keep going' }: { paths: string[]; title?: string }) {
  return (
    <section aria-labelledby="related" className="related">
      <h2 id="related">{title}</h2>
      <ul className="related-list">
        {paths.map((p) => {
          const m = pageMeta(p);
          return (
            <li key={p}>
              <a href={p}>
                <span className="related-kind">{SECTION_INDEX[m.section].label}</span>
                <span className="related-title">{m.short}</span>
                <span className="related-blurb">{m.blurb}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Sources({ keys, threads }: { keys: OfficialKey[]; threads: ThreadKey[] }) {
  return (
    <section aria-labelledby="sources" className="sources">
      <h2 id="sources">Sources, checked {LAST_CHECKED}</h2>
      <ul className="sources-list">
        {keys.map((k) => (
          <li key={k}>
            <a href={OFFICIAL[k].url} rel="noopener">
              {OFFICIAL[k].label}
            </a>
          </li>
        ))}
        {threads.map((t) => (
          <li key={t}>
            <a href={THREADS[t].url} rel="noopener nofollow">
              {THREADS[t].forum}, {THREADS[t].date}: {THREADS[t].title}
            </a>
          </li>
        ))}
      </ul>
      <p className="sources-note">
        Help pages change. If a step no longer matches what you see, the company&rsquo;s own help page is the
        authority.
      </p>
    </section>
  );
}

/** Inline link to a verified official page. */
export function Official({ k, children }: { k: OfficialKey; children?: ReactNode }) {
  return (
    <a href={OFFICIAL[k].url} rel="noopener">
      {children ?? OFFICIAL[k].label}
    </a>
  );
}

/** A real public case, set as a correction notice. */
export function CaseFile({ thread, observed, children }: { thread: ThreadKey; observed: string; children: ReactNode }) {
  const t = THREADS[thread];
  return (
    <article className="notice case-file">
      <div className="notice-head">
        <span className="tag">Case file</span>
        <span className="rid">
          {t.forum} · {t.date}
        </span>
      </div>
      <p className="notice-claim" data-nosnippet>
        The AI said: <span className="struck">{observed}</span>
      </p>
      <p className="notice-correction">{children}</p>
      <div className="notice-dateline">
        <a href={t.url} rel="noopener nofollow">
          Read the public thread
        </a>
        <span>Paraphrased</span>
      </div>
    </article>
  );
}

export function CopyBlock({ label, text, note }: { label: string; text: string; note?: ReactNode }) {
  return (
    <div className="copyblock">
      <div className="copyblock-head">
        <span>{label}</span>
        <CopyButton text={text} />
      </div>
      <pre className="code">{text}</pre>
      {note ? <p className="copyblock-note">{note}</p> : null}
    </div>
  );
}

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rule callout">
      <span className="callout-label">{label}</span>
      {children}
    </div>
  );
}

export function HowTo({ children }: { children: ReactNode }) {
  return <div className="howto">{children}</div>;
}

export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="howto-step">
      <span className="howto-num">Step {n}</span>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

/** Small index card grid used on hubs and index pages. */
export function IndexCards({ paths }: { paths: string[] }) {
  return (
    <ul className="index-cards">
      {paths.map((p) => {
        const m = pageMeta(p);
        return (
          <li key={p}>
            <a href={p}>
              <span className="related-title">{m.short}</span>
              <span className="related-blurb">{m.blurb}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
