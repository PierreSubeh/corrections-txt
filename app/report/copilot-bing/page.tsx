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

const PATH = '/report/copilot-bing';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `Query: "[your search or question]"
The answer says [Business name] [the wrong claim]. This is not correct.
Correct fact: [one sentence].
Evidence: [link to the live page or listing that shows the correct fact]`;

const FAQS: Faq[] = [
  {
    q: 'Where do I report a wrong Copilot answer?',
    a: 'Rate the response with thumbs down and describe the issue; where the icon sits depends on the app. For errors in Bing results, use the Feedback link at the bottom of the results page.',
  },
  {
    q: 'Will Bing remove a result if I report it?',
    a: 'Not necessarily. Microsoft says reporting a concern will not necessarily result in removal, and Bing does not control what other websites publish.',
  },
  {
    q: 'How do I fix my business hours in Bing and Copilot?',
    a: 'Update your listing in Bing Places for Business at bing.com/forbusiness. We found no published timeline for when changes appear.',
  },
  {
    q: 'When should I use the Bing Content Removal Tool?',
    a: 'Only when a page has been removed or has changed. Remove outdated cache is for a page that is still live but no longer says the old thing. It is not a way to change a page that is still wrong.',
  },
  {
    q: 'How fast was the off market case fixed?',
    a: 'The owner said the answer was corrected about a day after using the feedback route. That is one public anecdote, not a typical or promised timeline.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Microsoft has separate routes for a wrong Copilot answer, a wrong Bing result, a wrong business listing and an
          outdated copy of a page. None guarantees a change. Here is which route matches which problem, and one public
          case where the feedback route was followed by a fix.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/wrong-business-hours-address-phone',
        '/fix/ai-says-business-closed',
        '/tools/report-pack',
        '/tools/business-facts-page',
        '/fix/ai-confuses-business-with-another',
        '/report/chatgpt',
      ]}
      sources={['bingConcern', 'bingPlaces', 'bingContentRemoval', 'bingWebmasterHelp', 'indexNow']}
      threads={['copilotOffMarket']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>A Copilot answer: thumbs down on the response, then describe the issue. The layout varies by app.</li>
          <li>
            A Bing results page: the <em>Feedback</em> link at the bottom.
          </li>
          <li>
            A single Bing result: <em>Report a problem</em> in its three dot menu.
          </li>
          <li>Your business listing: Bing Places for Business at bing.com/forbusiness.</li>
          <li>An outdated copy of a changed page: the Content Removal Tool in Bing Webmaster Tools.</li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is in Copilot and Bing</h2>
      <p>
        Microsoft&rsquo;s page on <Official k="bingConcern">reporting a concern to Bing</Official> sends factual
        errors on Bing to the Feedback link at the bottom of the page, business details to Bing Places, and site owners
        to Bing Webmaster Tools. For Copilot, Microsoft support describes rating a response with thumbs down and
        describing the issue.
      </p>
      <p>
        Bing does not control what other websites publish. If the wrong fact lives on someone else&rsquo;s page,
        Microsoft points you to that site&rsquo;s owner.
      </p>

      <h2 id="steps">The exact steps</h2>
      <HowTo>
        <Step n={1} title="Record what you see">
          <p>Screenshot the Copilot answer or Bing result. Note the exact query, the date and the app you used.</p>
        </Step>
        <Step n={2} title="Rate the Copilot response">
          <p>
            Select thumbs down on the response and describe the issue with the correct fact and an evidence link.
          </p>
        </Step>
        <Step n={3} title="Send Bing feedback">
          <p>
            On the Bing results page, select <em>Feedback</em> at the bottom. Paste the report text below, including a
            link to the live page that shows the correct fact.
          </p>
        </Step>
        <Step n={4} title="Report the specific result">
          <p>
            If one result carries the error, open its three dot menu and select <em>Report a problem</em>. A Microsoft
            Q&amp;A moderator pointed to this route in the case below.
          </p>
        </Step>
        <Step n={5} title="Update Bing Places">
          <p>
            For hours, address or phone, go to <Official k="bingPlaces">Bing Places for Business</Official> at
            bing.com/forbusiness (bingplaces.com now redirects there), sign in, select your listing and edit it.
          </p>
        </Step>
        <Step n={6} title="Refresh an outdated page">
          <p>
            If a page has changed but Bing still shows the old version, sign in to the{' '}
            <Official k="bingContentRemoval">Content Removal Tool</Official> and use <em>Remove outdated cache</em>.
            Only do this once the live page is correct.
          </p>
        </Step>
      </HowTo>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>Works for Copilot feedback and the Bing Feedback link. Replace the brackets.</p>
      <CopyBlock
        label="Report text for Copilot and Bing"
        text={REPORT_TEXT}
        note="One error per report. The report generator fills this in for each engine."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        Microsoft says reporting a concern will not necessarily result in removal. We found no published timeline for
        Copilot feedback, Bing Feedback or Bing Places changes.
      </p>

      <CaseFile thread="copilotOffMarket" observed="This house is off market.">
        An owner selling a house found Copilot in Bing saying it was no longer for sale. A moderator suggested
        confirming every listing source showed it as active, reporting it with Report a problem on the result and the
        Feedback link at the bottom of Bing, with a link to the active listing, and trying the Content Removal Tool if
        that failed. The owner used the feedback route and said it was corrected about a day later. One anecdote, not a
        typical timeline.
      </CaseFile>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>The Content Removal Tool on an unchanged page.</strong> <em>Remove outdated cache</em> is for pages
          that have changed. Fix the page first.
        </li>
        <li>
          <strong>IndexNow for other people&rsquo;s pages.</strong> <Official k="indexNow">IndexNow</Official> lets
          site owners notify search engines, including Bing, about their own URLs only.
        </li>
        <li>
          <strong>Expecting a report to remove content.</strong> Microsoft says it will not necessarily.
        </li>
        <li>
          <strong>Bing Places for facts on other websites.</strong> It covers your listing, not directories or articles.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <ul>
        <li>
          <strong>Your Bing Places listing.</strong> Hours, address, phone and status, alongside your other listings;
          see <a href="/fix/wrong-business-hours-address-phone">the listings guide</a> and{' '}
          <a href="/fix/ai-says-business-closed">AI says your business is closed</a>.
        </li>
        <li>
          <strong>Your website.</strong> Publish a plain <a href="/tools/business-facts-page">facts section</a>. After
          updating a page, you can notify Bing about your own URLs with IndexNow. Site owners can also use{' '}
          <Official k="bingWebmasterHelp">Bing Webmaster Tools</Official>.
        </li>
        <li>
          <strong>Other sites.</strong> Ask the webmaster to correct the page. Once it has changed, request a refresh
          of the outdated copy.
        </li>
        <li>
          <strong>A similar name.</strong> If Copilot blends you with another company, see{' '}
          <a href="/fix/ai-confuses-business-with-another">AI is confusing your business with another</a>.
        </li>
      </ul>
    </GuideArticle>
  );
}
