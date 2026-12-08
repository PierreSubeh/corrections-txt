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

const PATH = '/report/chatgpt';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `This answer about [Business name] is wrong. It says [the wrong claim].
Correct fact: [one sentence].
Evidence: [link to a page that shows the correct fact]
Cited source: [link, if any], which [does not say this / is about a different business].`;

const FAQS: Faq[] = [
  {
    q: 'Can I edit what ChatGPT says about my business?',
    a: 'No. OpenAI does not offer businesses a way to edit answers. You can flag a wrong answer with thumbs down and fix the web pages ChatGPT search cites.',
  },
  {
    q: 'Should I use OpenAI’s privacy request to fix business information?',
    a: 'No. The request to remove personal data from ChatGPT responses is for individuals under privacy laws such as GDPR, submitted by the person or an authorized representative with ID or other proof. Company facts belong in feedback and in the sources.',
  },
  {
    q: 'Does the Report Content form cover inaccurate information?',
    a: 'Its list of reasons has no category for inaccurate information. The form is for potential policy violations and illegal content. For an ordinary factual mistake, use thumbs down on the message.',
  },
  {
    q: 'How long until ChatGPT stops giving the wrong answer?',
    a: 'OpenAI publishes no timeline and does not promise a change. It says reported domains and content may be reviewed by its Model Quality team, which is a review, not a correction on request.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          ChatGPT has no editor for business owners. You can flag a wrong answer from the message itself, use
          OpenAI&rsquo;s report form when the problem is legal or a policy violation, and fix the pages ChatGPT search
          cites. Here is which route fits which problem.
        </>
      }
      faqs={FAQS}
      related={[
        '/tools/report-pack',
        '/fix/ai-confuses-business-with-another',
        '/tools/business-facts-page',
        '/fix/ai-says-business-closed',
        '/fix/ai-defamation',
        '/report/perplexity',
      ]}
      sources={['openaiReporting', 'openaiReportForm', 'openaiPrivacyRemoval']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>
            Under any ChatGPT message: the thumbs down icon, then <em>Select an issue</em>.
          </li>
          <li>
            A safety or legal problem: <em>Safety or Legal concern</em> in that same list.
          </li>
          <li>
            Potential policy violations or illegal content: OpenAI&rsquo;s <em>Report Content</em> form. Shared links
            have <em>Report conversation</em>.
          </li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is in ChatGPT</h2>
      <p>
        OpenAI&rsquo;s help page on <Official k="openaiReporting">reporting content in ChatGPT</Official> starts
        inside the conversation, with the thumbs down icon under the message. For an ordinary factual mistake about your
        business, that feedback is the general route. The <em>Safety or Legal concern</em> option and the separate{' '}
        <Official k="openaiReportForm">Report Content form</Official> are for problems beyond a wrong fact.
      </p>
      <p>
        Report from the conversation where the wrong answer appeared. If the answer came from ChatGPT search and lists
        sources, note them before you do anything else.
      </p>

      <h2 id="steps">The exact steps</h2>
      <HowTo>
        <Step n={1} title="Record the answer">
          <p>
            Screenshot your question and the full answer, including any cited sources. Note the date and copy your
            exact prompt.
          </p>
        </Step>
        <Step n={2} title="Select thumbs down on the wrong message">
          <p>Tap thumbs down under the message that contains the error, not a later reply.</p>
        </Step>
        <Step n={3} title="Select an issue">
          <p>
            Choose the issue that fits. For a plain factual error, pick the closest option and add a short note if a
            text box is offered. If the answer raises a safety or legal problem, choose{' '}
            <em>Safety or Legal concern</em> and follow the prompts.
          </p>
        </Step>
        <Step n={4} title="Use the Report Content form only when it fits">
          <p>
            The form covers potential policy violations and illegal content in products including ChatGPT and ChatGPT
            search. Its reasons are violence and self harm; sexual exploitation and abuse; child exploitation; age
            inappropriate content; bullying and harassment; spam, fraud and deception; privacy violation; and
            intellectual property. There is no category for inaccurate information.
          </p>
          <p>
            It asks what the content is, for URLs, a screenshot and more detail, and whether you believe the content is
            illegal, with an explanation and the law you are relying on. Copyright and trademark have separate forms.
          </p>
        </Step>
        <Step n={5} title="Reporting a shared conversation">
          <p>
            If someone sent you a shared ChatGPT link containing the wrong answer, use <em>Report conversation</em> on
            that shared link.
          </p>
        </Step>
      </HowTo>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>Use this wherever a text box is offered after thumbs down. Replace the brackets and keep it to one error.</p>
      <CopyBlock
        label="Report text for ChatGPT feedback"
        text={REPORT_TEXT}
        note="The report generator fills this in and sizes it for each engine."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        OpenAI does not offer a way to edit answers, publishes no timeline for feedback, and does not promise a change.
        Its reporting page says reported domains and other content &ldquo;may be reviewed by OpenAI&rsquo;s Model
        Quality team,&rdquo; which may apply filters or other measures so ChatGPT relies less on unreliable sources in
        later answers. That is a review, not a correction made on request.
      </p>
      <p>
        If you send a report, keep the date and screenshot. Ask the same question again later and compare, rather than
        treating one new answer as proof either way.
      </p>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>The privacy portal for company facts.</strong> OpenAI&rsquo;s{' '}
          <Official k="openaiPrivacyRemoval">personal data removal request</Official> (Privacy Portal, then{' '}
          <em>Make a Privacy Request</em>, then <em>Remove personal data from ChatGPT responses</em>) is for
          individuals under privacy laws such as GDPR. The person concerned or an authorized representative submits
          it with government issued ID or other proof, and each case is weighed. It is not for business hours,
          services or company history.
        </li>
        <li>
          <strong>The Report Content form for a simple mistake.</strong> It has no inaccurate information category.
        </li>
        <li>
          <strong>Arguing in the chat.</strong> There is no documented way that a correction typed into your
          conversation changes what ChatGPT tells other people.
        </li>
        <li>
          <strong>Services that promise to edit ChatGPT.</strong> OpenAI offers no editing route for businesses.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <p>ChatGPT search answers cite web pages. Those pages are the part you can change.</p>
      <ul>
        <li>
          <strong>Cited sources.</strong> Open every one. If a page carries the wrong fact, ask its owner to correct
          it. If it describes a different business with a similar name, follow{' '}
          <a href="/fix/ai-confuses-business-with-another">AI is confusing your business with another</a>.
        </li>
        <li>
          <strong>Your website.</strong> A plain <a href="/tools/business-facts-page">facts section</a> states your
          name, location, services and contact details in one place.
        </li>
        <li>
          <strong>Listings.</strong> Wrong hours, phone or a closed status usually start in a listing; see{' '}
          <a href="/fix/ai-says-business-closed">AI says your business is closed</a>.
        </li>
      </ul>
      <p>
        When an answer shows no sources, there is no page to trace. Your feedback and consistent public facts are the
        inputs you control. For false and damaging claims, see <a href="/fix/ai-defamation">this guide</a> and speak
        to a lawyer.
      </p>
    </GuideArticle>
  );
}
