import { SITE_URL } from '@/lib/site';
import { TOOL_PAGES, LAST_CHECKED, pageMeta } from '@/lib/guides';
import { guideMetadata, ld, breadcrumbJsonLd, webAppJsonLd, Crumbs, IndexCards } from '@/app/_components/guide';

const PATH = '/tools';
export const metadata = guideMetadata(PATH);

export default function ToolsIndex() {
  const m = pageMeta(PATH);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: m.title,
        description: m.description,
        url: `${SITE_URL}${PATH}`,
        hasPart: [
          ...TOOL_PAGES.map((p) => webAppJsonLd(p)),
          { '@type': 'WebApplication', name: 'Correction wizard', url: `${SITE_URL}/wizard`, applicationCategory: 'BusinessApplication', operatingSystem: 'Any' },
          { '@type': 'WebApplication', name: 'corrections.json validator', url: `${SITE_URL}/validator`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any' },
        ],
      },
      breadcrumbJsonLd(m),
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <section className="hero" style={{ padding: '0 0 56px' }}>
        <div className="wrap">
          <div className="folio">Tool Desk · corrections.txt · Free tools</div>
          <Crumbs m={m} />
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.6vw, 56px)' }}>
            {m.h1}
          </h1>
          <p className="lede">
            Fixing what an AI says about your business is mostly careful paperwork: the same facts everywhere, and short
            reports with evidence. These tools do that paperwork. They run in your browser, and nothing you type is
            stored.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">For business owners</span>
          <h2 className="section-title">Write the report. Publish the facts.</h2>
          <IndexCards paths={TOOL_PAGES.map((p) => p.path)} />
        </div>
      </section>

      <section className="band tint" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <span className="section-label">Make it part of the record</span>
          <h2 className="section-title">corrections.txt, an open standard for publishing a correction.</h2>
          <p className="lede">
            Publish the correct fact on your own site, in a format people and machines can read. No AI engine has
            committed to reading it; it is an open proposal. The <a href="/spec">specification</a> and the public{' '}
            <a href="/registry">registry</a> are free to use.
          </p>
          <div className="colrule-2">
            <div className="col">
              <h3>
                <a href="/wizard" style={{ color: 'inherit' }}>
                  Correction wizard
                </a>
              </h3>
              <p>
                Turn one wrong AI answer into a CORRECTIONS/1.0 record: a corrections.json file, a corrections page
                for your site, and an optional entry on the public registry.
              </p>
            </div>
            <div className="col">
              <h3>
                <a href="/validator" style={{ color: 'inherit' }}>
                  Validator
                </a>
              </h3>
              <p className="endmark">
                Check a corrections.json file against the specification, or check whether a live domain publishes one.
              </p>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-faint)', fontSize: 15, marginTop: 40, maxWidth: 760 }}>
            Independent and free. Not affiliated with Google, OpenAI, Microsoft, Apple or Perplexity. Last checked{' '}
            {LAST_CHECKED}.
          </p>
        </div>
      </section>
    </main>
  );
}
