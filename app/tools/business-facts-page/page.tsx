import { pageMeta, LAST_CHECKED } from '@/lib/guides';
import {
  guideMetadata,
  ld,
  breadcrumbJsonLd,
  webAppJsonLd,
  faqJsonLd,
  Crumbs,
  FaqSection,
  Related,
  Official,
  type Faq,
} from '@/app/_components/guide';
import FactsClient from './facts-client';

const PATH = '/tools/business-facts-page';
export const metadata = guideMetadata(PATH);

const WIX_HELP = 'https://support.wix.com/en/article/adding-structured-data-markup-to-your-sites-pages-2546962';
const SQUARESPACE_HELP = 'https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks';
const WORDPRESS_HELP = 'https://wordpress.org/documentation/article/custom-html/';
const SHOPIFY_HELP = 'https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor';

const FAQS: Faq[] = [
  {
    q: 'Will a facts section make AI answers correct?',
    a: 'It cannot guarantee that. Google says no special structured data is needed to appear in AI Overviews, and no engine promises to prefer your page. What it does is give every engine and every customer one clear, current place to read your name, address, phone and hours, which removes one common source of errors.',
  },
  {
    q: 'Do I need to put anything in a .well-known folder?',
    a: 'No. Paste the block into an ordinary page on your site, such as your About or Contact page. Nothing needs a special location or file.',
  },
  {
    q: 'What is sameAs?',
    a: 'sameAs is a schema.org property that lists other official pages about the same business, such as your social profiles. It tells machines that those profiles and your website describe one business, which helps when another company has a similar name. Only list profiles you control.',
  },
  {
    q: 'Should I use Organization or LocalBusiness?',
    a: 'Use LocalBusiness, or one of its more specific types, if customers visit you or you serve a local area. Use Organization for a company without a public location. Opening hours are only included in the schema for LocalBusiness types.',
  },
  {
    q: 'Should the schema match the visible text?',
    a: 'Yes. Google’s structured data guidelines expect markup to describe content that is visible on the page. The full block keeps both together, which is why it is the recommended option.',
  },
];

export default function BusinessFactsPage() {
  const m = pageMeta(PATH);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [webAppJsonLd(m), breadcrumbJsonLd(m), faqJsonLd(FAQS)],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <section className="hero" style={{ padding: '0 0 48px' }}>
        <div className="wrap">
          <div className="folio">Tool Desk · corrections.txt · Business facts</div>
          <Crumbs m={m} />
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.6vw, 56px)' }}>
            {m.h1}
          </h1>
          <p className="lede">
            Fill in your details once. You get a plain &ldquo;Facts about your business&rdquo; section and matching
            Organization or LocalBusiness schema markup, ready to paste into Wix, Squarespace, WordPress or Shopify.
            Everything is escaped and generated in your browser.
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <FactsClient />
          <noscript>
            <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)', marginTop: 24 }}>
              This generator needs JavaScript. Without it, add a section to your About or Contact page headed
              &ldquo;Facts about&rdquo; your business, listing your exact name, address, phone, hours, website and
              official profiles in plain text.
            </p>
          </noscript>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="spec-doc tool-notes">
            <span className="section-label">Where to paste it</span>
            <h2 style={{ marginTop: 8 }}>Adding the block to your website</h2>
            <p>
              Put it on a page that already exists and is linked from your menu, such as About or Contact. One copy is
              enough. Keep the details identical to your Google Business Profile, Bing Places and Apple Business
              listings.
            </p>

            <h3>WordPress</h3>
            <p>
              In the block editor, add a <em>Custom HTML</em> block and paste the full block. WordPress&rsquo;s{' '}
              <a href={WORDPRESS_HELP} rel="noopener">Custom HTML documentation</a> notes that users without the
              unfiltered_html capability, such as Contributors, have scripts sanitized, so paste it from an
              administrator account if the schema disappears on save.
            </p>

            <h3>Squarespace</h3>
            <p>
              Add a <em>Code</em> block, set it to HTML, and paste the full block. Squarespace&rsquo;s{' '}
              <a href={SQUARESPACE_HELP} rel="noopener">code block help</a> says adding JavaScript to a code block
              needs the Core, Plus or Advanced plan. On other plans, paste the plain text version into a text block
              instead.
            </p>

            <h3>Wix</h3>
            <p>
              Wix handles the two parts separately. Add the facts as ordinary text on your page using the plain text
              version. Then add the schema through the page&rsquo;s SEO settings: <em>Pages &amp; Menu</em>, the more
              actions icon next to the page, <em>SEO Basics</em>, the <em>Advanced SEO</em> tab,{' '}
              <em>Structured Data Markup</em>, <em>Add New Markup</em>. Wix&rsquo;s{' '}
              <a href={WIX_HELP} rel="noopener">structured data help</a> says it accepts JSON-LD under 7,000
              characters; if it rejects the script tags, paste only the part between them. Wix already adds Local
              Business markup to the homepage when a business name and location are set, so add yours to a different
              page, such as About.
            </p>

            <h3>Shopify</h3>
            <p>
              In the <a href={SHOPIFY_HELP} rel="noopener">theme editor</a>, open the page template you want, add a
              section, and choose a custom code section; many current themes call it <em>Custom Liquid</em>. Paste the
              full block and save. If your theme has no such section, paste the plain text into a page and ask your
              developer to add the schema.
            </p>

            <h3>Check it</h3>
            <p>
              After publishing, view the page to confirm the facts show, then use Google&rsquo;s{' '}
              <Official k="urlInspection">URL Inspection tool</Official> in Search Console to ask for a recrawl. Google
              documents the fields it reads in its <Official k="localBusinessDocs">LocalBusiness</Official> and{' '}
              <Official k="organizationDocs">Organization</Official> structured data guides.
            </p>

            <h2>What this does and does not do</h2>
            <p>
              A facts section gives engines and customers one consistent source, and the optional &ldquo;not affiliated
              with&rdquo; line helps when another business has a similar name. It does not change what any AI engine
              says on its own: Google says there is{' '}
              <Official k="aiFeaturesDocs">no special structured data required</Official> for AI Overviews. Pair it with
              the steps on the <a href="/fix">fix desk</a>. To publish a specific correction as well, the{' '}
              <a href="/wizard">corrections.txt wizard</a> writes a corrections page and file under an open standard.
              Last checked {LAST_CHECKED}.
            </p>
            <FaqSection faqs={FAQS} />
            <Related
              paths={[
                '/fix/ai-confuses-business-with-another',
                '/fix/wrong-business-hours-address-phone',
                '/fix/ai-wrong-services-or-description',
                '/tools/report-pack',
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
