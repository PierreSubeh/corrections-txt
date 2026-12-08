import {
  GuideArticle,
  guideMetadata,
  Callout,
  CopyBlock,
  HowTo,
  Step,
  Official,
  type Faq,
} from '@/app/_components/guide';

const PATH = '/guides/ai-reputation-management';
export const metadata = guideMetadata(PATH);

const QUERY_SET = `[Business name]
[Business name] [city]
[Business name] reviews
[Business name] hours
[Business name] phone number
Is [Business name] open
Is [Business name] the same as [similarly named business]
Best [what you do] in [city]`;

const LOG_HEADER = `Date | Engine | Signed in? | Exact query | What it said | Wrong? | Sources cited | Action taken | Next check`;

const FAQS: Faq[] = [
  {
    q: 'Can anyone guarantee to change what AI says about my business?',
    a: 'No. None of the official help pages we checked offers businesses a way to edit or approve AI answers, and none describes a paid route to change or remove one. What exists is feedback, listing and website corrections, knowledge panel edits and legal reporting routes, and each company decides what to do with them.',
  },
  {
    q: 'How often should I check AI answers about my business?',
    a: 'This guide suggests a monthly check, and a weekly one while you are waiting on a specific correction. No engine publishes a recommended schedule. Using the same queries each time matters more than frequency, because it lets you compare.',
  },
  {
    q: 'Should I block AI features from using my website?',
    a: 'Think carefully first. Google’s Search generative AI control in Search Console, and page level controls such as nosnippet, keep your own content out of AI Overviews and AI Mode. They cannot stop an AI answer from repeating what other sites say about you, and they remove your own correct facts from the picture.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Nobody can edit an AI answer on your behalf. What you can manage are the things AI answers are built from:
          your listings, the facts on your website, your knowledge panel and the pages that talk about you. Add the
          reporting routes each company offers and a simple monthly check, and that is the whole toolkit.
        </>
      }
      faqs={FAQS}
      related={['/fix', '/report', '/tools', '/tools/report-pack', '/tools/business-facts-page', '/examples']}
      sources={[
        'aioHelp',
        'aiFeaturesDocs',
        'searchGenAiControl',
        'genAiControls',
        'gbpEdit',
        'bingPlaces',
        'appleBusiness',
        'kpFeedback',
        'urlInspection',
        'indexNow',
        'refreshOutdated',
        'bingContentRemoval',
        'geminiFeedback',
        'openaiReporting',
        'bingConcern',
        'perplexityReport',
        'googleLegal',
        'claimReviewDocs',
      ]}
      threads={['noContactPoint']}
      standard={false}
    >
      <Callout label="The short version">
        <ol>
          <li>Keep your Google, Bing and Apple listings correct. AI answers copy them.</li>
          <li>Publish one plain, consistent set of facts on your own website.</li>
          <li>Claim your knowledge panel if you have one.</li>
          <li>Report specific errors in each engine, one error at a time, with evidence.</li>
          <li>Run the same set of searches every month and keep a log.</li>
        </ol>
      </Callout>

      <h2 id="controls">The controls that actually exist</h2>

      <h3>1. Your business listings</h3>
      <p>
        Listings are the most direct control you have, because you can edit them yourself. Update your{' '}
        <Official k="gbpEdit">Google Business Profile</Official>, your listing in{' '}
        <Official k="bingPlaces">Bing Places for Business</Official> and your place card in{' '}
        <Official k="appleBusiness">Apple Business</Official>. Name, hours, address, phone, website and services
        should match everywhere, and your business name should match your real signage. Our guide to{' '}
        <a href="/fix/wrong-business-hours-address-phone">wrong hours, address or phone numbers</a> has the steps for
        each.
      </p>

      <h3>2. The facts on your own website</h3>
      <p>
        Give every engine one clear page to read: your legal and trading name, what you do and do not offer, where you
        operate, and how to reach you. Google says there are no extra requirements and no special structured data
        needed to appear in its AI features, so plain, consistent text matters most. Schema markup that matches the
        text is a sensible addition, not a fix on its own. The{' '}
        <a href="/tools/business-facts-page">business facts page generator</a> writes both.
      </p>
      <p>
        After you change a page, ask Google to recrawl it with the{' '}
        <Official k="urlInspection">URL Inspection tool</Official> in Search Console. Bing supports the{' '}
        <Official k="indexNow">IndexNow</Official> protocol, which lets site owners notify it about their own changed
        pages.
      </p>

      <h3>3. Opting your own site out of AI features</h3>
      <p>
        Google now lets a site owner keep the whole site out of AI Overviews, AI Mode and generative AI features in
        Discover with the <Official k="searchGenAiControl">Search generative AI control</Official> in Search Console,
        rolled out to all websites as of August 31, 2026. Page level controls such as <code>nosnippet</code>,{' '}
        <code>max-snippet</code> and <code>data-nosnippet</code> work on single pages or passages, as Google explains
        in <Official k="genAiControls">its generative AI controls page</Official>. These only cover your own site, and
        for most businesses they backfire: an overview about you can still be built from other pages, just without
        your correct facts.
      </p>

      <h3>4. Your knowledge panel</h3>
      <p>
        If your organization has a Google knowledge panel, claim it and use <em>Suggest edits</em> with public
        evidence. Anyone can use the <em>Feedback</em> link below a panel. See{' '}
        <a href="/fix/edit-google-knowledge-panel">how to edit or claim a Google knowledge panel</a>.
      </p>

      <h3>5. Feedback in each engine</h3>
      <p>
        Every major engine has a way to flag a bad answer: thumbs down and <em>Report a problem</em> on Google AI
        Overviews, <em>Bad response</em> in Gemini, thumbs down in ChatGPT and Copilot, the Bing{' '}
        <em>Feedback</em> link, and the flag icon in Perplexity. The <a href="/report">report guides</a> show where
        each button is, and the <a href="/tools/report-pack">AI error report generator</a> writes a short, neutral
        report for each one.
      </p>

      <h3>6. Outdated pages you do not own</h3>
      <p>
        Once another site has corrected or removed a page, Google&rsquo;s{' '}
        <Official k="refreshOutdated">Refresh Outdated Content tool</Official> and the{' '}
        <Official k="bingContentRemoval">Bing Content Removal Tool</Official> can ask for the old version to be dropped
        from results. Neither removes a page that still carries the wrong information.
      </p>

      <h3>7. Legal routes</h3>
      <p>
        For false statements you believe are unlawful, Google has a{' '}
        <Official k="googleLegal">legal reporting troubleshooter</Official> that covers AI Overviews and AI Mode,
        Gemini has <em>Report legal issue</em>, and OpenAI has a Report Content form. These are legal steps: speak to
        a lawyer first. Our guide to <a href="/fix/ai-defamation">false and damaging AI claims</a> covers evidence and
        each route. It is not legal advice.
      </p>

      <h3>8. A public corrections page on your own site</h3>
      <p>
        Everything above happens inside other companies&rsquo; systems. The one record you fully control is your own
        site. <a href="/spec">corrections.txt</a> is an open standard for publishing a correction there: a plain
        corrections page that leads with the correct fact, plus a machine readable file at
        /.well-known/corrections.json listing the wrong claim, the correction and your evidence. It only covers
        verifiable facts, not reviews or opinions. No AI engine has committed to reading it; it is an open proposal
        that gives people, crawlers and agents one dated place to find your side. The{' '}
        <a href="/wizard">wizard</a> writes both files, the <a href="/validator">validator</a> checks them, and
        verified records are listed in the public <a href="/registry">registry</a>.
      </p>

      <h2 id="does-not-exist">What does not exist</h2>
      <ul>
        <li>
          <strong>An edit portal for AI answers.</strong> None of the help pages we checked offers a business a way to
          rewrite or approve what an AI answer says.
        </li>
        <li>
          <strong>An off switch for your business.</strong> Google says AI Overviews are a core Search feature that
          cannot be turned off. You can keep your own site out of them, but not stop an overview about you. Searchers
          can pick the Web filter in their own searches, which shows text links without AI Overviews.
        </li>
        <li>
          <strong>A paid route to removal.</strong> None of the help pages we checked describes one. Be cautious about
          any offer that promises one.
        </li>
        <li>
          <strong>A published timeline or threshold.</strong> None of these companies publishes how many reports it takes
          or how long a correction takes to appear in AI answers.
        </li>
        <li>
          <strong>Fact check markup as a lever.</strong> Google is{' '}
          <Official k="claimReviewDocs">phasing out ClaimReview</Official> in Search.
        </li>
        <li>
          <strong>Winning an argument with a chatbot.</strong> Correcting ChatGPT or Gemini in your own chat does not
          change what other people are told.
        </li>
      </ul>

      <p>
        Volunteers in Google&rsquo;s own help community say the same. In one{' '}
        <a href="/examples#reviews">public case</a>, a Product Expert said there is no direct contact point at Google
        for editing an AI Overview, and pointed the owner to the controls above: a verified profile, flagging wrong
        reviews where they are hosted, and precise feedback.
      </p>

      <h2 id="routine">A monthly routine you can run yourself</h2>
      <p>
        A spreadsheet is enough; you do not need special software.
      </p>
      <HowTo>
        <Step n={1} title="Fix your query set">
          <p>
            Write down the searches a customer would actually use, and keep them identical every month so the results
            are comparable.
          </p>
          <CopyBlock label="Starter query set" text={QUERY_SET} note="Replace the brackets. Add any query where you have seen an error before." />
        </Step>
        <Step n={2} title="Search each engine the same way">
          <p>
            Run the set in Google Search (note any AI Overview), Gemini, ChatGPT, Copilot or Bing, and Perplexity. Use
            the same device and location each time, and note whether you were signed in, because answers can vary.
          </p>
        </Step>
        <Step n={3} title="Log what you see">
          <p>
            One row per engine and query. Take a screenshot of anything wrong and save the sources it cites.
          </p>
          <CopyBlock label="Log columns" text={LOG_HEADER} />
        </Step>
        <Step n={4} title="Fix the sources first">
          <p>
            For each error, find where it came from. Correct your own listings and pages, and ask the owners of other
            pages for corrections with your evidence. Common patterns are covered in{' '}
            <a href="/fix">the fix finder</a>, and the <a href="/examples">real examples</a> show what they look like.
          </p>
        </Step>
        <Step n={5} title="Report what remains">
          <p>
            Report each remaining error in the engine where you saw it: one error, the correct fact and one evidence
            link. Note the date in your log.
          </p>
        </Step>
        <Step n={6} title="Compare next month">
          <p>
            Run the same set again and compare it with last month. If an error has gone, note the date. If it is
            still there after you fixed the sources, look for a source you missed before reporting again.
          </p>
        </Step>
      </HowTo>
    </GuideArticle>
  );
}
