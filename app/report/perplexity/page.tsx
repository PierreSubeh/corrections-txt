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

const PATH = '/report/perplexity';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `Query link: [URL of the Perplexity answer]
Error: The answer says [Business name] [the wrong claim].
Expected result: [the correct fact, in one sentence].
Evidence: [link to a page that shows the correct fact]
Cited source: [link], which [is outdated / is about a different business].`;

const FAQS: Faq[] = [
  {
    q: 'Where is the report button in Perplexity?',
    a: 'Use the flag icon below the answer. Perplexity’s help center also offers a support ticket through its support window.',
  },
  {
    q: 'What should I include in a Perplexity report?',
    a: 'Perplexity asks for the URL of the query, a description of the error and the result you expected. Adding one link that proves the correct fact makes the report easier to check.',
  },
  {
    q: 'Is there an email address for reporting wrong Perplexity answers?',
    a: 'Perplexity’s help article on incorrect answers names the flag icon and a support ticket, not an email address. Use those two routes.',
  },
  {
    q: 'How long does Perplexity take to fix a wrong answer?',
    a: 'Perplexity does not publish a timeline or promise that an answer will change. Correcting the sources it cites is the part you control.',
  },
  {
    q: 'Why does Perplexity keep repeating the same error?',
    a: 'Perplexity answers cite sources. If a cited page still carries the wrong fact, later answers can repeat it. Open the citations and fix or request fixes to those pages.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Perplexity asks for three things when you report a wrong answer: the link to the query, what is wrong, and
          what the answer should have said. Here is where the flag is, when to open a support ticket instead, and how to
          fix the sources Perplexity cites.
        </>
      }
      faqs={FAQS}
      related={[
        '/tools/report-pack',
        '/tools/business-facts-page',
        '/fix/ai-confuses-business-with-another',
        '/fix/wrong-business-hours-address-phone',
        '/fix/ai-says-business-closed',
        '/report/chatgpt',
      ]}
      sources={['perplexityReport']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>Below the answer: the flag icon.</li>
          <li>Or: a ticket through the support window in Perplexity&rsquo;s help center.</li>
          <li>Either way, include the query link, a description of the error and the result you expected.</li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is in Perplexity</h2>
      <p>
        Perplexity&rsquo;s help center article on{' '}
        <Official k="perplexityReport">reporting incorrect or inaccurate answers</Official> names two routes: the flag
        icon below the answer, or a ticket through its support window. The issues it lists include misinformation and
        outdated information, which covers most wrong business facts.
      </p>
      <p>
        The article does not give an email address for these reports, so use the flag or the ticket. Both let you send
        the details Perplexity asks for.
      </p>

      <h2 id="steps">The exact steps</h2>
      <HowTo>
        <Step n={1} title="Open the wrong answer and copy its link">
          <p>
            The URL of the query is the first thing Perplexity asks for. In a browser, copy the address of the page
            showing the answer.
          </p>
        </Step>
        <Step n={2} title="Record the answer and its sources">
          <p>
            Take a screenshot that includes the answer and its citations, and note the date. Open each cited source and
            write down which one carries the wrong fact.
          </p>
        </Step>
        <Step n={3} title="Select the flag icon below the answer">
          <p>
            Select the flag and describe the problem. Paste the report text below: the error, the expected result and
            one evidence link.
          </p>
        </Step>
        <Step n={4} title="Or open a support ticket">
          <p>
            If you need more room, create a ticket through the support window in Perplexity&rsquo;s help center. Include
            the query URL, a description of the error, the expected result and your evidence.
          </p>
        </Step>
        <Step n={5} title="Log it and check again">
          <p>
            Save the date, link and screenshot. Ask the same question again on a schedule and note what changes. The{' '}
            <a href="/tools/report-pack">AI error report generator</a> keeps a dated log.
          </p>
        </Step>
      </HowTo>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>This follows the three items Perplexity asks for. Replace the brackets and keep it to one error.</p>
      <CopyBlock
        label="Report text for Perplexity"
        text={REPORT_TEXT}
        note="Works in the flag form or a support ticket. The report generator fills it in for you."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        Perplexity&rsquo;s article explains how to report, but it does not publish a timeline for reviewing reports or
        promise that an answer will change. A report is an input, not an edit.
      </p>
      <p>
        Perplexity shows the sources behind its answers. As long as a cited page still carries the wrong fact, a later
        answer can repeat it, which is why the sources matter as much as the flag.
      </p>
      <p>
        If the wrong answer is still showing after the cited pages have been corrected, send one new report. Say what
        changed, link to the corrected page, and include the new query link rather than the old one.
      </p>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Correcting it in the same thread.</strong> That changes the conversation in front of you. There is no
          documented way it changes answers for other people.
        </li>
        <li>
          <strong>A report without the query link.</strong> Perplexity asks for it; without it the error is harder to
          find.
        </li>
        <li>
          <strong>Contact routes found elsewhere.</strong> The help article names the flag and the ticket. Use those.
        </li>
        <li>
          <strong>Many identical flags.</strong> Repeats add no new information.
        </li>
        <li>
          <strong>Services that promise to change Perplexity.</strong> Nobody outside Perplexity can edit its answers.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <p>Start with the citations under the wrong answer.</p>
      <ul>
        <li>
          <strong>Outdated pages.</strong> If a cited page is out of date, ask its owner to update it. If it is your
          own old page, add a plain sentence of context.
        </li>
        <li>
          <strong>Pages about someone else.</strong> If a citation describes a business with a similar name, follow{' '}
          <a href="/fix/ai-confuses-business-with-another">AI is confusing your business with another</a>.
        </li>
        <li>
          <strong>Listings and directories.</strong> If a citation is a map listing or directory, correct it with{' '}
          <a href="/fix/wrong-business-hours-address-phone">the listings guide</a>. If it wrongly shows you as closed,
          see <a href="/fix/ai-says-business-closed">AI says your business is closed</a>.
        </li>
        <li>
          <strong>Your website.</strong> A plain <a href="/tools/business-facts-page">facts section</a> gives every
          engine one clear page to cite for your name, address, hours and services.
        </li>
      </ul>
    </GuideArticle>
  );
}
