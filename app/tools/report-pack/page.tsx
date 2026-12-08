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
  type Faq,
} from '@/app/_components/guide';
import ReportPackClient from './report-pack-client';

const PATH = '/tools/report-pack';
export const metadata = guideMetadata(PATH);

const FAQS: Faq[] = [
  {
    q: 'Does this tool send my report to Google, OpenAI or anyone else?',
    a: 'No. It only writes text for you to copy. You paste it into each engine’s own feedback box yourself. Nothing you type is sent to this site or stored.',
  },
  {
    q: 'Will a report get the AI answer corrected?',
    a: 'There is no guarantee. Every engine treats feedback as an input, and none publishes a timeline. Reports work best after you have corrected the listing or page the answer was built from.',
  },
  {
    q: 'Why are the reports so short?',
    a: 'Feedback boxes are small and are read quickly. A single error, the correct fact and one evidence link is easier to act on than a long complaint. The companies do not publish exact limits, so the tool keeps each report under a conservative size.',
  },
  {
    q: 'What should I use as evidence?',
    a: 'A public page that shows the correct fact: your Google Business Profile, the contact or hours page on your website, a government or registry listing, or a recent news article. Avoid private documents and screenshots that only you can open.',
  },
];

export default function ReportPackPage() {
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
          <div className="folio">Tool Desk · corrections.txt · Report generator</div>
          <Crumbs m={m} />
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.6vw, 56px)' }}>
            {m.h1}
          </h1>
          <p className="lede">
            Enter what the AI said about your business and what is true. You get a short, neutral report for each
            engine&rsquo;s feedback box, a screenshot checklist and a dated evidence log. It runs entirely in your
            browser.
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <ReportPackClient />
          <noscript>
            <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)', marginTop: 24 }}>
              This generator needs JavaScript. Without it, use this pattern in any feedback box: what the answer says,
              that it is not correct, the correct fact in one sentence, and one link that proves it.
            </p>
          </noscript>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="spec-doc tool-notes">
            <span className="section-label">How to use it</span>
            <h2 style={{ marginTop: 8 }}>Before you paste a report anywhere</h2>
            <ol>
              <li>
                <strong>Fix the source first.</strong> If a listing or web page says the wrong thing, correct it before
                reporting. The <a href="/fix">fix desk</a> shows where to start for each kind of error.
              </li>
              <li>
                <strong>Take the screenshots.</strong> Use the checklist tab while the wrong answer is still on your
                screen. Answers change between searches.
              </li>
              <li>
                <strong>Paste one report per engine, from the wrong answer itself.</strong> Several engines attach your
                question and the answer to the report automatically. The <a href="/report">report guides</a> show
                where each button is.
              </li>
              <li>
                <strong>Keep the log.</strong> Add a line each time you check. No engine publishes how long a change
                takes, so your log is the record.
              </li>
            </ol>
            <p>
              The tool writes neutral, factual text on purpose. If you believe an answer is unlawful, such as a false and
              damaging claim, a feedback box is the wrong place: read <a href="/fix/ai-defamation">what you can do about
              false and damaging AI claims</a> and speak to a lawyer. Steps and button names were last checked in{' '}
              {LAST_CHECKED}.
            </p>
            <FaqSection faqs={FAQS} />
            <Related
              paths={['/fix/ai-overview-wrong-information', '/report/google-ai-overview', '/report/chatgpt', '/tools/business-facts-page']}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
