import {
  GuideArticle,
  guideMetadata,
  Callout,
  CaseFile,
  CopyBlock,
  HowTo,
  Step,
  Official,
  type Faq,
} from '@/app/_components/guide';

const PATH = '/report/google-ai-overview';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `Search: "[your search]"
The AI Overview says [Business name] [the wrong claim]. This is not correct.
Correct fact: [one sentence].
Evidence: [link to a page that shows the correct fact]
Cited source: [link], which [does not say this / is about a different business].`;

const FAQS: Faq[] = [
  {
    q: 'Where is the report button on a Google AI Overview?',
    a: 'At the bottom of the overview: select thumbs down, then Report a problem, choose a category, add details and select Submit. The three dot menu at the top right of the overview offers the same feedback.',
  },
  {
    q: 'Will reporting a wrong AI Overview remove it?',
    a: 'Not necessarily. Feedback is an input to Google, not an edit, and there is no published timeline. Fix the pages the overview cites as well, so a later overview has correct sources to draw on.',
  },
  {
    q: 'What does Google receive when I send feedback?',
    a: 'Google says feedback includes your most recent search and its results, plus the category and details you add, so report from the search that shows the error.',
  },
  {
    q: 'Should I use Google’s legal form for a wrong AI Overview?',
    a: 'Only if you believe the content is unlawful, such as defamation. The legal troubleshooter has an option for AI Overviews and AI Mode and is separate from feedback. Speak to a lawyer before filing. This is not legal advice.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Every AI Overview has a feedback button. It is the only direct way to tell Google an overview is wrong, and
          it does not edit the overview. Here is where it is, what to write, when the legal form fits instead, and
          what to fix at the source.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-overview-wrong-information',
        '/tools/report-pack',
        '/fix/how-to-remove-ai-overview',
        '/fix/ai-defamation',
        '/fix/ai-review-summary-wrong',
        '/tools/business-facts-page',
      ]}
      sources={['aioHelp', 'googleLegal', 'refreshOutdated', 'urlInspection', 'aiFeaturesDocs', 'gbpEdit', 'gbpEditsStatus']}
      threads={['noContactPoint', 'phoneMisattributed']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>
            Bottom of each AI Overview: thumbs up and thumbs down. Thumbs down leads to <em>Report a problem</em>.
          </li>
          <li>Top right of the overview: the three dot menu, with the same feedback.</li>
          <li>Content you believe is unlawful, such as defamation: Google&rsquo;s legal troubleshooter instead.</li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is on an AI Overview</h2>
      <p>
        Google&rsquo;s <Official k="aioHelp">help page for AI Overviews</Official> says the feature can make mistakes
        and asks people to send feedback when something does not look right. The icons sit below the overview text and
        its links. Overviews change with wording, location and device, so use the button on the overview that shows
        the error.
      </p>

      <h2 id="steps">How to report a wrong AI Overview: the exact steps</h2>
      <HowTo>
        <Step n={1} title="Run the search that shows the error">
          <p>
            Google notes that feedback includes your most recent search and its results, so report from that search.
            First take a screenshot showing the search box and the full overview, and note the date.
          </p>
        </Step>
        <Step n={2} title="Select the thumbs down icon">
          <p>At the bottom of the overview, select thumbs down, or open the three dot menu at the top right.</p>
        </Step>
        <Step n={3} title="Choose Report a problem and a category">
          <p>
            Select <em>Report a problem</em>, then the category that fits best.
          </p>
        </Step>
        <Step n={4} title="Add details in the text field">
          <p>
            Google recommends adding details. Paste the report text below with the brackets filled in: one wrong
            claim, the correct fact, one link that proves it.
          </p>
        </Step>
        <Step n={5} title="Submit and log it">
          <p>
            Select <em>Submit</em> and log the date. The <a href="/tools/report-pack">AI error report generator</a>{' '}
            keeps a dated log.
          </p>
        </Step>
      </HowTo>

      <Callout label="When the legal form is the right route">
        <p>
          If you believe an overview is unlawful, such as a false statement that defames your business, Google&rsquo;s{' '}
          <Official k="googleLegal">legal troubleshooter</Official> is a separate route. Choose Google Search, then the
          option for AI Overviews and AI Mode, confirm the request is about content generated by AI, and pick the legal
          reason, such as defamation. Google handles legal and policy reports separately, and legal removals are
          typically limited to the country where the content is unlawful. Speak to a lawyer first, and see{' '}
          <a href="/fix/ai-defamation">false and damaging AI claims</a>. This is not legal advice.
        </p>
      </Callout>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>Short and neutral works best. Replace everything in brackets.</p>
      <CopyBlock
        label="Report text for the AI Overview feedback box"
        text={REPORT_TEXT}
        note="One error per report. The report generator fills this in for each engine."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        Google publishes no timeline for AI Overview feedback. A Platinum Product Expert in Google&rsquo;s Search
        community has said there is no published threshold and no guarantee, and owners in public threads describe
        repeated feedback with no visible change.
      </p>

      <CaseFile thread="noContactPoint" observed="This business has mixed reviews.">
        A business with only positive reviews found an AI summary calling them mixed, using another company&rsquo;s
        reviews. A Gold Product Expert said Google has no direct contact point for editing AI Overviews, and suggested
        verifying the Business Profile, flagging the wrong reviews where they are hosted, and sending feedback saying
        what is wrong and what it should say. No instant fix.
      </CaseFile>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Reporting from a different search.</strong> Feedback carries the search you just ran.
        </li>
        <li>
          <strong>The Labs toggle.</strong> Turning off AI in Search in Labs affects Labs experiments, not AI
          Overviews. The Web filter hides them only in your own searches. See{' '}
          <a href="/fix/how-to-remove-ai-overview">how to remove AI Overviews</a>.
        </li>
        <li>
          <strong>Many identical reports.</strong> Copies from staff add no new information.
        </li>
        <li>
          <strong>The legal form for an ordinary mistake.</strong> A wrong opening time belongs in feedback.
        </li>
        <li>
          <strong>Anyone who promises removal.</strong> Nobody outside Google can remove or rewrite an AI Overview.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <p>
        The links under an overview show the pages it leaned on, and those are the part you control. The full routine
        is in <a href="/fix/ai-overview-wrong-information">Google AI Overview has wrong information</a>.
      </p>
      <ul>
        <li>
          <strong>Your website.</strong> Publish the correct facts in one plain{' '}
          <a href="/tools/business-facts-page">facts section</a>, then request a recrawl with the{' '}
          <Official k="urlInspection">URL Inspection tool</Official>. Google says{' '}
          <Official k="aiFeaturesDocs">no special structured data</Official> is needed for AI features.
        </li>
        <li>
          <strong>Your Business Profile.</strong> <Official k="gbpEdit">Edit your profile</Official>. Google says edits
          usually appear within 10 minutes and sometimes take up to 30 days.
        </li>
        <li>
          <strong>Pages you do not own.</strong> Ask the owner for a correction. Once the live page has changed or is
          gone, use the <Official k="refreshOutdated">Refresh Outdated Content tool</Official>. It is not for pages
          still showing the wrong information, your own verified site (use removals in Search Console) or a simple
          recrawl. Processing can take a few days; requests expire after 180 days.
        </li>
      </ul>
    </GuideArticle>
  );
}
