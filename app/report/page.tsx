import { SITE_URL } from '@/lib/site';
import { REPORT_PAGES, LAST_CHECKED, pageMeta } from '@/lib/guides';
import { guideMetadata, ld, breadcrumbJsonLd, Crumbs, IndexCards, Official, StandardNote } from '@/app/_components/guide';

const PATH = '/report';
export const metadata = guideMetadata(PATH);

const ROWS: { engine: string; button: string; legal: string; guide: string }[] = [
  {
    engine: 'Google AI Overviews',
    button: 'Thumbs down under the overview, then Report a problem',
    legal: 'Google legal troubleshooter, AI Overviews or AI Mode option',
    guide: '/report/google-ai-overview',
  },
  {
    engine: 'Google Business Profile and Maps',
    button: 'Edit profile for your listing; More, then Report summary in the Maps app',
    legal: 'Google legal troubleshooter',
    guide: '/report/google-business-profile-ai-description',
  },
  {
    engine: 'Gemini',
    button: 'Bad response under the answer, or Settings, then Send feedback',
    legal: 'More, then Report legal issue',
    guide: '/report/gemini',
  },
  {
    engine: 'ChatGPT',
    button: 'Thumbs down under the message, then Select an issue',
    legal: 'OpenAI Report Content form',
    guide: '/report/chatgpt',
  },
  {
    engine: 'Copilot and Bing',
    button: 'Feedback on the Copilot response; Feedback link at the bottom of Bing',
    legal: 'Microsoft Report a Concern',
    guide: '/report/copilot-bing',
  },
  {
    engine: 'Perplexity',
    button: 'Flag icon below the answer, or a support ticket from account settings',
    legal: 'Support ticket',
    guide: '/report/perplexity',
  },
];

export default function ReportIndex() {
  const m = pageMeta(PATH);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: m.title,
        description: m.description,
        url: `${SITE_URL}${PATH}`,
        hasPart: REPORT_PAGES.map((p) => ({ '@type': 'TechArticle', name: p.title, url: `${SITE_URL}${p.path}` })),
      },
      breadcrumbJsonLd(m),
    ],
  };
  return (
    <main className="spec-doc guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <div className="wrap-narrow">
        <div className="folio">Reporting Desk · corrections.txt · Report guides</div>
        <Crumbs m={m} />
        <h1>{m.h1}</h1>
        <p className="lede guide-lede">
          Every major AI engine has a way to flag a wrong answer. None lets a business edit the answer, and none
          promises a correction or a timeline. A report works best as the last step, after the source it was built from
          has been fixed.
        </p>
        <p className="spec-meta">
          Last checked {LAST_CHECKED} against each company&rsquo;s own help pages · An independent guide. corrections.txt
          is not affiliated with Google, OpenAI, Microsoft, Apple or Perplexity.
        </p>

        <h2 id="at-a-glance">Where the report button is, at a glance</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Engine</th>
                <th>Report a wrong answer</th>
                <th>Legal or policy route</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.guide}>
                  <td>
                    <a href={r.guide}>{r.engine}</a>
                  </td>
                  <td>{r.button}</td>
                  <td>{r.legal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="guides">The guides</h2>
        <IndexCards paths={REPORT_PAGES.map((p) => p.path)} />

        <h2 id="how-to-write">How to write a report that a reviewer can act on</h2>
        <ul>
          <li>
            <strong>One error per report.</strong> If an answer gets your hours and your address wrong, send two.
          </li>
          <li>
            <strong>Say what is true, not only what is wrong.</strong> One sentence, present tense, with a date if the
            fact changed recently.
          </li>
          <li>
            <strong>Link one piece of evidence.</strong> Your Business Profile, a contact page, a registry listing. Not
            a folder of attachments.
          </li>
          <li>
            <strong>Stay neutral.</strong> Anger and threats make a report harder to act on. If you believe the answer
            is unlawful, use the legal route instead, after speaking to a lawyer. This is not legal advice.
          </li>
          <li>
            <strong>Report from the answer itself.</strong> Several engines attach your question and the answer to the
            report automatically, as Google notes on its <Official k="aioHelp">AI Overviews help page</Official>.
          </li>
        </ul>
        <p>
          The <a href="/tools/report-pack">AI error report generator</a> writes this for you, kept short for each
          engine&rsquo;s feedback form, and keeps a dated log. If you have not fixed the source yet, start at the{' '}
          <a href="/fix">fix desk</a>.
        </p>

        <h2 id="after">What happens after you report</h2>
        <p className="endmark">
          Usually nothing you can see. Most feedback channels do not reply, and none publish how long a change takes.
          Google Business Profile edits and knowledge panel feedback from verified representatives are the exceptions
          that come with a status or an email. Search the same question weekly, note what you see, and treat a
          corrected answer as confirmed only when it holds across a few checks. The{' '}
          <a href="/guides/ai-reputation-management">AI reputation management guide</a> turns that into a monthly
          routine.
        </p>

        <h2 id="record">Make the correction public</h2>
        <StandardNote />
      </div>
    </main>
  );
}
