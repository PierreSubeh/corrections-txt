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

const PATH = '/fix/ai-overview-wrong-information';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `The AI Overview for the search "[your search]" says [Business name] [the wrong claim].
This is not correct. [The correct fact, in one sentence.]
Evidence: [link to a page that proves the correct fact]
The cited source [link] [does not say this / is about a different business].`;

const FAQS: Faq[] = [
  {
    q: 'Can I edit a Google AI Overview about my business?',
    a: 'No. Google does not offer businesses a way to edit or approve AI Overviews, and volunteer Product Experts in Google’s own community have said there is no direct contact point for changing one. You can send feedback on the overview and correct the pages and listings it draws from.',
  },
  {
    q: 'How many times should I report a wrong AI Overview?',
    a: 'Google publishes no threshold. One clear report per distinct error, with the correct fact and a link to evidence, is more useful than many vague ones. Report again only if the wrong claim is still showing after you have fixed the sources, and note the date each time.',
  },
  {
    q: 'How long does it take for a wrong AI Overview to change?',
    a: 'There is no published timeline. Business Profile edits usually appear within minutes but can take up to 30 days, and Refresh Outdated Content requests can take a few days to process. How quickly the AI Overview itself reflects those changes is not documented.',
  },
  {
    q: 'Will adding schema markup fix a wrong AI Overview?',
    a: 'Not on its own. Google says no special structured data is required to appear in AI Overviews. Clear facts on your own site, marked up consistently, make the correct version easier to find, but they do not override other sources.',
  },
  {
    q: 'Can I turn off AI Overviews for searches about my business?',
    a: 'No. AI Overviews are a core Search feature and there is no setting that removes them for a business. Individual searchers can use the Web filter to see links only. Site owners can limit how their own pages are quoted with snippet controls, which also affects normal search snippets.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          You cannot edit an AI Overview, and Google offers no one to call about it. What you can do is find the
          pages it is reading, correct them, send precise feedback, and check again. This is the order that tends to
          work.
        </>
      }
      faqs={FAQS}
      related={[
        '/report/google-ai-overview',
        '/tools/report-pack',
        '/fix/ai-confuses-business-with-another',
        '/fix/wrong-business-hours-address-phone',
        '/tools/business-facts-page',
        '/fix/how-to-remove-ai-overview',
      ]}
      sources={['aioHelp', 'googleLegal', 'refreshOutdated', 'urlInspection', 'gbpEdit', 'gbpEditsStatus', 'aiFeaturesDocs']}
      threads={['phoneMisattributed', 'noContactPoint', 'negativeUnsupported']}
    >
      <Callout label="The short answer">
        <ol>
          <li>Record the wrong AI Overview: screenshot, the exact search, the date.</li>
          <li>Open the sources it links to and find the page that carries the wrong fact.</li>
          <li>Fix what you control (your website, your Business Profile), then ask the owners of other pages.</li>
          <li>Send feedback from the overview itself: one error, the correct fact, one evidence link.</li>
          <li>Search again every week and log what you see. Google publishes no timeline.</li>
        </ol>
      </Callout>

      <h2 id="why">Why the AI Overview is wrong about your business</h2>
      <p>
        An AI Overview is written by a generative model from pages Google has indexed. Google&rsquo;s own help page
        for the feature says plainly that AI Overviews can make mistakes. When the subject is a small or local
        business, the mistakes usually trace back to one of a few causes:
      </p>
      <ul>
        <li>
          <strong>A similar name.</strong> Another company with a close name, in a different town or trade, gets
          blended with yours. This is the most common pattern in public complaints.
        </li>
        <li>
          <strong>A stale listing.</strong> An old directory entry, a duplicate map listing or a moved location
          still says what used to be true.
        </li>
        <li>
          <strong>Your own old pages.</strong> A portfolio page, a press release or an archived page can be read
          out of context.
        </li>
        <li>
          <strong>No source at all.</strong> Sometimes the cited pages do not support the claim. That still starts
          with the same steps, and it is exactly what your feedback should say.
        </li>
      </ul>

      <CaseFile thread="phoneMisattributed" observed="Your phone number belongs to a former client company.">
        A business that once did work for another company found that searches for that company returned the
        business&rsquo;s own phone number, so the wrong callers kept ringing. Repeated thumbs down feedback had not
        changed it. The suggestion from a Product Expert was to add clear context to the old portfolio page,
        keep sending feedback with screenshots, and use the outdated content tool for anything cached.
      </CaseFile>

      <h2 id="steps">When the AI Overview is wrong: step by step</h2>
      <HowTo>
        <Step n={1} title="Record it before anything changes">
          <p>
            AI Overviews vary by search wording, location, device and whether you are signed in. Take a screenshot
            that shows the search box and the full overview, then note the exact search, the date and the device.
            Try two or three natural variations of the search and record which ones show the error. The{' '}
            <a href="/tools/report-pack">AI error report generator</a> keeps a dated log you can copy.
          </p>
        </Step>
        <Step n={2} title="Open the sources and find the one that is wrong">
          <p>
            Expand the overview and open every linked source. For each one, write down whether it states the wrong
            fact, states the right fact, or does not mention it. You are looking for the page the error most likely
            came from. If none of the cited pages support the claim, that is worth saying in your feedback.
          </p>
        </Step>
        <Step n={3} title="Fix the sources you control">
          <p>
            Correct the fact everywhere you publish it: your website, your{' '}
            <Official k="gbpEdit">Google Business Profile</Official>, and your social profiles. If an old page of
            yours is being misread, add a plain sentence of context rather than deleting useful history. A short{' '}
            <a href="/tools/business-facts-page">facts section on your website</a> gives every engine one clear
            place to read your name, address, phone and hours.
          </p>
          <p>
            After you change a page on your own site, ask Google to recrawl it with the{' '}
            <Official k="urlInspection">URL Inspection tool</Official> in Search Console.
          </p>
        </Step>
        <Step n={4} title="Ask for fixes on pages you do not control">
          <p>
            Contact the owner of the directory, review site or article that carries the wrong fact and ask for a
            correction, with your evidence. Once that page has actually changed or been removed, use Google&rsquo;s{' '}
            <Official k="refreshOutdated">Refresh Outdated Content tool</Official> so the search result catches up.
            That tool only works when the live page no longer contains the old information; it does not remove pages
            that are still wrong.
          </p>
        </Step>
        <Step n={5} title="Send feedback from the AI Overview itself">
          <p>
            Under the overview, select the thumbs down icon, then <em>Report a problem</em>, choose the category that
            fits, and add details in the text box. The three dot menu at the top of the overview offers the same
            feedback. Google notes that your feedback includes the search and its results, so report from the exact
            search that shows the error.
          </p>
          <p>Keep it to one error. Neutral wording, a correct fact and a link do more than a long complaint.</p>
          <CopyBlock
            label="Report text to adapt"
            text={REPORT_TEXT}
            note="Replace everything in brackets. The report generator fills this in and keeps it short."
          />
        </Step>
        <Step n={6} title="Check again, on a schedule">
          <p>
            Repeat the same searches weekly and add each result to your log. When the overview changes, note the
            date. If the error returns, look for a source you missed before reporting again.
          </p>
        </Step>
      </HowTo>

      <h2 id="damaging">If the AI Overview is wrong and damaging</h2>
      <p>
        Feedback is for quality problems. If an AI Overview makes a false statement that you believe is unlawful,
        such as defamation, Google&rsquo;s <Official k="googleLegal">legal reporting troubleshooter</Official> has a
        path for content in AI Overviews and AI Mode. A legal report is separate from feedback, and filing one is
        a legal step: speak to a lawyer about your situation first. Our guide to{' '}
        <a href="/fix/ai-defamation">false and damaging AI claims</a> covers evidence and the reporting routes. This is
        not legal advice.
      </p>

      <CaseFile thread="negativeUnsupported" observed="Customers are dissatisfied with this company.">
        A company with a strong rating found an AI Overview describing widespread complaints, while the sources
        cited under the summary did not contain that criticism. Weeks of feedback and a legal removal request had
        not changed it when they posted. It is a reminder that a report is an input to Google, not an override.
      </CaseFile>

      <h2 id="does-not-work">What does not work when an AI Overview is wrong</h2>
      <ul>
        <li>
          <strong>Arguing with a chatbot.</strong> Telling Gemini or ChatGPT that a fact is wrong in a chat does not
          change what Google Search shows other people.
        </li>
        <li>
          <strong>Mass reporting.</strong> Dozens of identical reports from staff add no new information.
        </li>
        <li>
          <strong>Services that promise removal.</strong> Nobody outside Google can remove or rewrite an AI Overview.
        </li>
        <li>
          <strong>Disputing genuine reviews.</strong> If the summary reflects real customer reviews of your
          business, reply to those reviews; reporting them as false will not hold up.
        </li>
        <li>
          <strong>Fact check markup as a fix.</strong> Google is <Official k="claimReviewDocs">phasing out
          ClaimReview</Official> in Search results, so it is not a route to correcting an overview.
        </li>
      </ul>

      <h2 id="timeline">How long a wrong AI Overview takes to change</h2>
      <p>
        No published timeline exists for AI Overviews. The parts that are documented are the inputs: Google says
        Business Profile edits usually take about 10 minutes but can take up to 30 days, and Refresh Outdated Content
        requests can take a few days to process. Plan for weeks, keep your log, and treat any change as something to
        confirm with a fresh search rather than a single sighting.
      </p>
    </GuideArticle>
  );
}
