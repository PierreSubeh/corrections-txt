import { SITE_URL } from '@/lib/site';
import { FIX_PAGES, REPORT_PAGES, TOOL_PAGES, OTHER_PAGES, LAST_CHECKED, pageMeta } from '@/lib/guides';
import { guideMetadata, ld, breadcrumbJsonLd, Crumbs, IndexCards } from '@/app/_components/guide';

const PATH = '/fix';
export const metadata = guideMetadata(PATH);

interface Problem {
  label: string;
  sub: string;
  guide: string;
  source: string;
}
interface Place {
  label: string;
  sub: string;
  guide: string;
  report: string;
}

const PROBLEMS: Record<string, Problem> = {
  overview: {
    label: 'An AI Overview says something false',
    sub: 'Google Search',
    guide: '/fix/ai-overview-wrong-information',
    source:
      'Open the links under the answer and find the page that carries the wrong fact. Correct it if it is yours; ask the owner if it is not.',
  },
  confused: {
    label: 'It mixes us up with another company',
    sub: 'Similar name, other town or trade',
    guide: '/fix/ai-confuses-business-with-another',
    source:
      'Make your Business Profile and website state your exact name, location and trade, add a plain not affiliated statement, and suggest edits on the other listing if it carries your details.',
  },
  closed: {
    label: 'It says we are closed',
    sub: 'Temporarily or permanently',
    guide: '/fix/ai-says-business-closed',
    source:
      'Check your Business Profile status and special hours, look for an old or duplicate listing marked closed, and check for a closed business with a similar name.',
  },
  listing: {
    label: 'Our hours, address or phone are wrong',
    sub: 'Google, Bing or Apple Maps',
    guide: '/fix/wrong-business-hours-address-phone',
    source:
      'Correct Google Business Profile, Bing Places and Apple Business first, then make your website say exactly the same thing.',
  },
  services: {
    label: 'The description or services list is wrong',
    sub: 'Business Profile or Maps summary',
    guide: '/fix/ai-wrong-services-or-description',
    source:
      'Write your own Business Profile description and services, and publish a clear list of what you do and do not offer on your website.',
  },
  reviews: {
    label: 'The review summary is wrong',
    sub: 'Or uses someone else’s reviews',
    guide: '/fix/ai-review-summary-wrong',
    source:
      'Find the reviews the summary is drawing on. If they belong to another company, collect links that show it. Genuine reviews of your business are not something to dispute.',
  },
  panel: {
    label: 'Our knowledge panel is wrong',
    sub: 'The box beside search results',
    guide: '/fix/edit-google-knowledge-panel',
    source:
      'Claim the knowledge panel if you can, then suggest edits as a verified representative with public links as proof. Descriptions come from other sources, so fix those.',
  },
  damaging: {
    label: 'It says something false and damaging',
    sub: 'A claim that could hurt the business',
    guide: '/fix/ai-defamation',
    source:
      'Preserve evidence first and correct any source you can. If you believe the claim is defamatory, speak to a lawyer about each company’s legal reporting route. This is informational, not legal advice.',
  },
  hide: {
    label: 'I just want AI Overviews gone',
    sub: 'For my own searches',
    guide: '/fix/how-to-remove-ai-overview',
    source:
      'There is no official off switch. After each search, select the Web filter to see links only. The Labs toggle does not remove AI Overviews.',
  },
};

const PLACES: Record<string, Place> = {
  'google-ai-overview': {
    label: 'Google AI Overview',
    sub: 'Or AI Mode',
    guide: '/report/google-ai-overview',
    report: 'Under the overview, select thumbs down, then Report a problem, pick a category and add the correct fact.',
  },
  'google-maps': {
    label: 'Google Maps or Business Profile',
    sub: 'Description, summary or listing',
    guide: '/report/google-business-profile-ai-description',
    report:
      'Edit your own profile. For a Maps summary, use More, then Report summary in the Google Maps app. For another listing, use Suggest an edit.',
  },
  gemini: {
    label: 'Gemini',
    sub: 'gemini.google.com or the app',
    guide: '/report/gemini',
    report: 'Select Bad response under the answer and choose a reason, or open Settings, then Send feedback.',
  },
  chatgpt: {
    label: 'ChatGPT',
    sub: 'Including ChatGPT search',
    guide: '/report/chatgpt',
    report: 'Select thumbs down under the message and describe the error. Open the sources it cites and fix those.',
  },
  'copilot-bing': {
    label: 'Copilot or Bing',
    sub: 'Including Bing Maps',
    guide: '/report/copilot-bing',
    report:
      'Use the feedback option on the Copilot response, the Feedback link at the bottom of Bing results, and update Bing Places.',
  },
  perplexity: {
    label: 'Perplexity',
    sub: 'Web or app',
    guide: '/report/perplexity',
    report: 'Use the flag icon below the answer, or open a support ticket from your account settings with the link to your query.',
  },
  'apple-maps': {
    label: 'Apple Maps or Siri',
    sub: 'Place card',
    guide: '/fix/wrong-business-hours-address-phone',
    report: 'Update your place card in Apple Business, and review any changes Apple makes after customer reports.',
  },
  other: {
    label: 'Somewhere else',
    sub: 'Another assistant or site',
    guide: '/tools/report-pack',
    report: 'Look for a feedback or report option beside the answer, and send one short, neutral report with evidence.',
  },
};

function href(wrong?: string, where?: string) {
  const q = new URLSearchParams();
  if (wrong) q.set('wrong', wrong);
  if (where) q.set('where', where);
  const s = q.toString();
  return `/fix${s ? `?${s}` : ''}#diagnose`;
}

export default async function FixHub({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const wrongParam = typeof sp.wrong === 'string' && sp.wrong in PROBLEMS ? sp.wrong : undefined;
  const whereParam = typeof sp.where === 'string' && sp.where in PLACES ? sp.where : undefined;
  const problem = wrongParam ? PROBLEMS[wrongParam] : undefined;
  const place = whereParam ? PLACES[whereParam] : undefined;
  const m = pageMeta(PATH);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: m.title,
        description: m.description,
        url: `${SITE_URL}${PATH}`,
        hasPart: [...FIX_PAGES, ...REPORT_PAGES, ...TOOL_PAGES, ...OTHER_PAGES].map((p) => ({
          '@type': p.section === 'tools' ? 'WebApplication' : 'TechArticle',
          name: p.title,
          url: `${SITE_URL}${p.path}`,
        })),
      },
      breadcrumbJsonLd(m),
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <section className="hero" style={{ padding: '0 0 56px' }}>
        <div className="wrap">
          <div className="folio">Fix Desk · corrections.txt · Last checked {LAST_CHECKED}</div>
          <Crumbs m={m} />
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.6vw, 56px)' }}>
            {m.h1}
          </h1>
          <p className="lede">
            No AI company lets you edit what it says about your business. Each has a report channel, and none promise
            a fix. What works is slower and more reliable: correct the source the answer was built from, report the
            answer with evidence, and check again.
          </p>
        </div>
      </section>

      <section className="band" id="diagnose">
        <div className="wrap">
          <span className="section-label">The diagnostic</span>
          <h2 className="section-title">Two questions, then your steps.</h2>

          <div className="picker">
            <span className="picker-label">1. What is wrong?</span>
            <ul className="picker-options">
              {Object.entries(PROBLEMS).map(([key, p]) => (
                <li key={key}>
                  <a href={href(key, whereParam)} aria-current={key === wrongParam ? 'true' : undefined}>
                    {p.label}
                    <span className="opt-sub">{p.sub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="picker">
            <span className="picker-label">2. Where did you see it?</span>
            <ul className="picker-options">
              {Object.entries(PLACES).map(([key, p]) => (
                <li key={key}>
                  <a href={href(wrongParam, key)} aria-current={key === whereParam ? 'true' : undefined}>
                    {p.label}
                    <span className="opt-sub">{p.sub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="diagnosis" aria-live="polite">
            <span className="picker-label">3. Your steps</span>
            {problem && place ? (
              <article className="notice">
                <div className="notice-head">
                  <span className="tag">Your steps</span>
                  <span className="rid">
                    {problem.label} · {place.label}
                  </span>
                </div>
                <ol>
                  {wrongParam === 'hide' ? (
                    <>
                      <li>
                        <strong>For your own searches:</strong> {problem.source}{' '}
                        <a href={problem.guide}>How to remove AI Overviews</a>.
                      </li>
                      <li>
                        <strong>If an answer about your business is also wrong:</strong> {place.report}{' '}
                        <a href={place.guide}>Full report guide</a>.
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <strong>Record it.</strong> Screenshot the answer with the question or search visible, and note
                        the date. <a href="/tools/report-pack">The report generator keeps a dated log</a>.
                      </li>
                      <li>
                        <strong>Fix the source.</strong> {problem.source}{' '}
                        <a href={problem.guide}>Read the full guide</a>.
                      </li>
                      <li>
                        <strong>Report the answer.</strong> {place.report}{' '}
                        <a href={place.guide}>{place.guide.startsWith('/report') ? 'Step by step report guide' : 'See the guide'}</a>.
                      </li>
                      <li>
                        <strong>Check again weekly.</strong> Ask the same question, note what changed, and report again
                        only if a fixed source is still being ignored. No engine publishes a timeline.
                      </li>
                      {wrongParam !== 'damaging' ? (
                        <li>
                          <strong>Make it part of the record.</strong> If you run a website, publish the correction on
                          it with <a href="#record">corrections.txt</a>, an open standard. <a href="/wizard">The
                          wizard</a> writes the page and the file.
                        </li>
                      ) : null}
                    </>
                  )}
                </ol>
                <div className="notice-dateline">
                  <a href="/fix#diagnose">Start over</a>
                  <span>Last checked {LAST_CHECKED}</span>
                </div>
              </article>
            ) : (
              <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-soft)', fontSize: 17 }}>
                {problem
                  ? `You picked: ${problem.label.toLowerCase()}. Now pick where you saw it, or go straight to the full guide. `
                  : place
                    ? `You picked: ${place.label}. Now pick what is wrong, or go straight to the report guide. `
                    : 'Pick one answer in each list. Every option is a plain link, so this works without JavaScript and you can bookmark the result. '}
                {problem ? <a href={problem.guide}>Full guide</a> : place ? <a href={place.guide}>Report guide</a> : null}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">What actually works</span>
          <h2 className="section-title">A report is an input, not an override.</h2>
          <div className="colrule-3">
            <div className="col">
              <span className="num">01</span>
              <h3>Fix the source</h3>
              <p>
                AI answers are assembled from listings and web pages. Correct your Business Profile, Bing Places, Apple
                Business and your own site first, and ask other sites to correct theirs.
              </p>
            </div>
            <div className="col">
              <span className="num">02</span>
              <h3>Report precisely</h3>
              <p>
                One error per report, the correct fact in a sentence, one link that proves it. Neutral wording is
                easier for a reviewer to act on than an angry paragraph.
              </p>
            </div>
            <div className="col">
              <span className="num">03</span>
              <h3>Check on a schedule</h3>
              <p className="endmark">
                Ask the same question weekly and keep a dated log. Nobody publishes a timeline, so your own notes are
                the only record of what changed and when.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">Problem guides</span>
          <h2 className="section-title">Start from what is wrong.</h2>
          <IndexCards paths={FIX_PAGES.map((p) => p.path)} />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">Report guides</span>
          <h2 className="section-title">Where the report button is, engine by engine.</h2>
          <IndexCards paths={REPORT_PAGES.map((p) => p.path)} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">Free tools and guides</span>
          <h2 className="section-title">Do the paperwork in minutes.</h2>
          <IndexCards paths={[...TOOL_PAGES.map((p) => p.path), ...OTHER_PAGES.map((p) => p.path)]} />
        </div>
      </section>

      <section className="band tint" id="record" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <span className="section-label">Make it part of the record</span>
          <h2 className="section-title">A report fades. A published correction stays.</h2>
          <p className="lede">
            Every step above happens inside someone else&rsquo;s system. corrections.txt is an open standard for the
            part you control: a corrections page on your own site that leads with the correct fact, plus a machine
            readable file at /.well-known/corrections.json with the wrong claim, the correction and your evidence. It
            covers verifiable facts only, not reviews or opinions. No AI engine has committed to reading it; it is an
            open proposal that gives people, crawlers and agents one dated place to find your side.
          </p>
          <div className="btn-row">
            <a className="btn primary" href="/wizard">
              Write a correction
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
          <p style={{ fontFamily: 'var(--serif)', color: 'var(--ink-faint)', fontSize: 15, marginTop: 28, maxWidth: 760 }}>
            corrections.txt is independent and is not affiliated with Google, OpenAI, Microsoft, Apple or Perplexity.
            Every step on these pages was checked against the company&rsquo;s own help pages in {LAST_CHECKED}.
          </p>
        </div>
      </section>
    </main>
  );
}
