import {
  GuideArticle,
  guideMetadata,
  Callout,
  HowTo,
  Step,
  Official,
  type Faq,
} from '@/app/_components/guide';

const PATH = '/fix/ai-defamation';
export const metadata = guideMetadata(PATH);

const FAQS: Faq[] = [
  {
    q: 'Can I sue ChatGPT or an AI company for defamation?',
    a: 'It depends on the law where you are and on the facts of your situation. Only a lawyer who can look at both can advise you. Nothing on this page is legal advice.',
  },
  {
    q: 'Is a legal report the same as clicking thumbs down?',
    a: 'No. Thumbs down and similar feedback tell a company an answer was unhelpful or inaccurate. A legal report is a separate route for content you believe is unlawful. Google, for example, says its legal reports and policy reports are separate, and that a policy report does not serve as legal notice.',
  },
  {
    q: 'Will a legal report get the AI answer removed?',
    a: 'There is no guarantee, and none of these companies publishes a timeline for AI answers. Google notes that when it does remove content for legal reasons, removal is typically limited to the country where the content is illegal.',
  },
  {
    q: 'Can my company use OpenAI’s privacy request to remove false claims?',
    a: 'No. That portal is for individuals removing personal information about themselves under privacy laws, with proof of identity. For company facts, use the in product report or OpenAI’s Report Content form.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          When an AI answer says something false and harmful about your company, the steps are the same whichever
          engine said it: separate fact from opinion, save the evidence, use the right reporting route, fix the source
          and talk to a lawyer. Nobody can promise the answer will change.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-overview-wrong-information',
        '/fix/ai-review-summary-wrong',
        '/report/google-ai-overview',
        '/report/chatgpt',
        '/tools/report-pack',
      ]}
      sources={[
        'googleLegal',
        'aioHelp',
        'geminiFeedback',
        'openaiReporting',
        'openaiReportForm',
        'openaiPrivacyRemoval',
        'copilotTransparency',
        'bingConcern',
        'perplexityReport',
      ]}
      threads={['negativeUnsupported']}
      standard={false}
    >
      <Callout label="Not legal advice">
        <p>
          This page explains the reporting routes each company publishes and how to keep good records. It is not legal
          advice. Whether a statement is unlawful, and what you can do about it, depends on the law where you are and
          the facts. For that, speak to a lawyer who handles defamation or media law in your country. Nothing here
          promises an outcome: every route below is a request that the company decides on.
        </p>
      </Callout>

      <Callout label="The short answer">
        <ol>
          <li>Sort the claim: a false statement of fact, an opinion, or a fair summary of real reviews.</li>
          <li>Save the evidence now: screenshots, the query link, the cited sources and a dated log.</li>
          <li>Use the product&rsquo;s own route: feedback for a plain error, the legal report for content you believe is unlawful.</li>
          <li>Ask the owner of any cited page to correct it.</li>
          <li>If the claim may be defamatory, speak to a lawyer before you file or say anything in public.</li>
        </ol>
      </Callout>

      <h2 id="fact-or-opinion">First, separate false facts from opinions and real reviews</h2>
      <p>
        Not everything unflattering is false. Sort what the AI said into three piles first:
      </p>
      <ul>
        <li>
          <strong>A false statement of fact.</strong> Something that can be checked and is untrue: that you were shut
          down by a regulator, that you were convicted of something, that you do not hold a license you do hold. These
          are the kind of claims legal reporting routes exist for, though whether a particular one is unlawful is a
          question for a lawyer.
        </li>
        <li>
          <strong>Opinion.</strong> Wording such as overpriced or disappointing is a judgement, not a checkable fact.
          It may be unfair, but it is not something you can show to be false.
        </li>
        <li>
          <strong>A fair summary of genuine reviews.</strong> If real customers said it, the fix is replying to those
          reviews and improving, not a report. If the summary uses another company&rsquo;s reviews, or the cited
          sources do not say it, that is a factual error: see{' '}
          <a href="/fix/ai-review-summary-wrong">the AI review summary is wrong</a>.
        </li>
      </ul>

      <p>
        Expect a slow, uncertain process whichever pile it falls in. In one{' '}
        <a href="/fix/ai-review-summary-wrong">public case</a>, weeks of feedback and a legal removal request had not
        changed an AI Overview whose cited sources did not support its claim.
      </p>

      <h2 id="evidence">Preserve the evidence before anything changes</h2>
      <p>AI answers change between searches and over time. Record the claim while you can still see it.</p>
      <HowTo>
        <Step n={1} title="Screenshot the whole answer">
          <p>
            Capture the question or search and the full answer, then note the date, time, device, country and whether
            you were signed in. Record which variations of the question repeat the claim.
          </p>
        </Step>
        <Step n={2} title="Save a link to the conversation or query">
          <p>
            Where the product offers a share link or a link to the query, save it. Perplexity, for example, asks for
            the URL of the query when you report an answer.
          </p>
        </Step>
        <Step n={3} title="Save the cited sources">
          <p>
            Open every source the answer links to. Save a copy or PDF of each page with its address and the date, and
            note whether it states the claim, contradicts it or does not mention it.
          </p>
        </Step>
        <Step n={4} title="Keep a dated log">
          <p>
            One line per sighting and per report you file. The <a href="/tools/report-pack">AI error report
            generator</a> keeps a dated evidence log you can copy into a document for your lawyer.
          </p>
        </Step>
      </HowTo>

      <h2 id="routes">The reporting routes, engine by engine</h2>

      <h3>Google AI Overviews and AI Mode</h3>
      <p>
        Google&rsquo;s <Official k="googleLegal">Report Content On Google troubleshooter</Official> is the legal route.
        Choose Google Search, select AI Overviews or AI Mode as the product, and answer yes when it asks whether your
        request relates to content generated by AI in a Google product. The legal reasons include{' '}
        <em>Defamation</em>, which Google describes as covering content that defames you or your business or
        organization. Google says legal and policy reports are separate, and that removals for legal reasons
        typically apply only in the country where the content is illegal.
      </p>
      <p>
        For ordinary inaccuracy, use the feedback under the overview instead: thumbs down, then{' '}
        <em>Report a problem</em>. The steps are in <a href="/report/google-ai-overview">how to report a wrong Google
        AI Overview</a>.
      </p>

      <h3>Gemini</h3>
      <p>
        Below the response, select <em>More</em>, then <em>Report legal issue</em>, choose a reason and follow the
        instructions. You need to be signed in. See Google&rsquo;s{' '}
        <Official k="geminiFeedback">Gemini feedback help page</Official>.
      </p>

      <h3>ChatGPT</h3>
      <p>
        Under the message, tap the thumbs down, then <em>Select an issue</em>, choose <em>Safety or Legal
        concern</em> and follow the prompts. For a shared conversation link, use <em>Report conversation</em>. OpenAI
        also has a <Official k="openaiReportForm">Report Content form</Official>. Its listed reasons do not include a
        category for false statements about a business, but the form asks whether you believe the content is illegal
        and lets you explain why and cite the law. OpenAI&rsquo;s{' '}
        <Official k="openaiReporting">reporting help page</Official> says reported content may be reviewed; it does
        not promise a change. Its privacy request for removing personal data is for individuals, not company facts.
      </p>

      <h3>Microsoft Copilot and Bing</h3>
      <p>
        Use the feedback option on the Copilot response, usually a thumbs down, and describe the problem; the buttons
        vary by app. Microsoft&rsquo;s <Official k="copilotTransparency">Copilot transparency note</Official> also
        links a Report a Concern form. For Bing, Microsoft&rsquo;s page on{' '}
        <Official k="bingConcern">how to report a concern</Official> says reporting will not necessarily result in
        removal, and that Bing does not control what websites publish, so contact the site owner for content on their
        site. See <a href="/report/copilot-bing">how to report wrong information in Copilot and Bing</a>.
      </p>

      <h3>Perplexity</h3>
      <p>
        Use the flag icon below the answer, or open a ticket through Perplexity&rsquo;s support window, which opens
        from your account settings. Include the
        URL of the query, a description of the error and what the answer should say. See{' '}
        <a href="/report/perplexity">how to report an incorrect Perplexity answer</a>.
      </p>

      <h2 id="source">Fix the source the claim came from</h2>
      <p>
        A report deals with one answer; the page behind the claim can feed the next. If a cited page carries the false
        statement, ask its owner for a correction with your evidence, and correct anything of yours that could be
        misread. Our guide to{' '}
        <a href="/fix/ai-overview-wrong-information">a wrong Google AI Overview</a> walks through finding and fixing
        sources, including Google&rsquo;s tool for refreshing pages that have already changed.
      </p>
      <p>
        For a plain factual error, such as a wrong closure or location, a public correction on your own site under the
        open <a href="/spec">corrections.txt</a> standard can help people and crawlers find the correct fact. Where a
        claim may be defamatory, ask your lawyer before publishing anything that repeats it.
      </p>

      <h2 id="lawyer">Speak to a lawyer, and be careful in public</h2>
      <p>
        Defamation law differs from country to country. A lawyer who handles defamation or media law where you are
        can tell you whether you have a claim and whether a legal report is the right first step. Bring your log,
        screenshots and saved sources.
      </p>
      <p>
        Until you have that advice, keep your own public posts to the correct facts. Calling something defamation, or
        threatening action, in a public post is a claim of its own; ask your lawyer before you say anything like that.
      </p>
    </GuideArticle>
  );
}
