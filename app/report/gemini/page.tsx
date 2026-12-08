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

const PATH = '/report/gemini';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `This response about [Business name] is wrong. It says [the wrong claim].
Correct fact: [one sentence].
[If mixed up: We are not affiliated with [other business name] in [city].]
Evidence: [link to a page that shows the correct fact]`;

const FAQS: Faq[] = [
  {
    q: 'Where is the feedback button in Gemini?',
    a: 'Below each response. Select Bad response, optionally choose a reason and add details, then Submit. For general feedback, go to Settings & help, then Send feedback. For a legal problem, select More below the response, then Report legal issue. You need to be signed in.',
  },
  {
    q: 'What does Google receive when I send Gemini feedback?',
    a: 'Google says feedback includes the conversation, any files you uploaded and content from connected apps. Report from a chat that contains nothing private.',
  },
  {
    q: 'Why can I not add details to my feedback?',
    a: 'Google says work accounts with Pro and school accounts cannot add additional feedback beyond the rating.',
  },
  {
    q: 'Gemini mixed my business up with another one. What do I report?',
    a: 'Rate the response with Bad response and say plainly that the details belong to a different business, naming it if you can. Then check your Business Profile for duplicate or merged notifications and suggest an edit on whichever Maps listing is wrong.',
  },
  {
    q: 'How long does it take for Gemini to change a wrong answer?',
    a: 'Google publishes no timeline for Gemini feedback and does not promise a change. Fixing your Business Profile, the other listing and your website is the part you control.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Gemini lets you rate a response and say what is wrong, send general feedback, or report a legal issue. None
          of these edits the answer. Here is where each button is, what Google receives, and what to fix in the Google
          data about your business.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-confuses-business-with-another',
        '/report/google-business-profile-ai-description',
        '/report/google-ai-overview',
        '/fix/edit-google-knowledge-panel',
        '/tools/report-pack',
        '/tools/business-facts-page',
      ]}
      sources={['geminiFeedback', 'gbpEdit', 'gbpEditsStatus', 'mapsEditPlace']}
      threads={['geminiMerge', 'geminiSimilarName']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>
            Below the response: <em>Bad response</em>, with an optional reason and details.
          </li>
          <li>
            General feedback: <em>Settings &amp; help</em>, then <em>Send feedback</em>.
          </li>
          <li>
            A legal problem: <em>More</em> below the response, then <em>Report legal issue</em>.
          </li>
          <li>All three need you to be signed in.</li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is in Gemini</h2>
      <p>
        Google&rsquo;s <Official k="geminiFeedback">Gemini Apps help page</Official> documents three routes. The
        response rating is tied to one answer, so use it when a specific response gets your business wrong.{' '}
        <em>Send feedback</em> suits a broader problem, and <em>Report legal issue</em> is for content you believe is
        unlawful.
      </p>
      <p>
        Know what goes with your report. Google says feedback includes the conversation, uploaded files and content
        from connected apps. If the chat holds private files or customer details, ask the question again in a new chat
        and report from there.
      </p>

      <h2 id="steps">The exact steps</h2>
      <HowTo>
        <Step n={1} title="Sign in and record the answer">
          <p>
            Sign in to Gemini. Screenshot the question and the wrong response, and note the date and exact wording.
          </p>
        </Step>
        <Step n={2} title="Select Bad response">
          <p>Below the response, select <em>Bad response</em>.</p>
        </Step>
        <Step n={3} title="Add a reason and details, then Submit">
          <p>
            Optionally select a reason, enter feedback and include files, then select <em>Submit</em>. Paste the report
            text below. Work accounts with Pro and school accounts cannot add additional feedback.
          </p>
        </Step>
        <Step n={4} title="Send general feedback for a broader problem">
          <p>
            At gemini.google.com, open <em>Settings &amp; help</em>, select <em>Send feedback</em>, describe the
            problem, add a screenshot if you want, and select <em>Send</em>.
          </p>
        </Step>
        <Step n={5} title="Use Report legal issue only for unlawful content">
          <p>
            Below the response, select <em>More</em>, then <em>Report legal issue</em>, choose a reason and follow the
            instructions. Speak to a lawyer first and see{' '}
            <a href="/fix/ai-defamation">false and damaging AI claims</a>. This is not legal advice.
          </p>
        </Step>
      </HowTo>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>Replace the brackets. Delete the affiliation line if no other business is involved.</p>
      <CopyBlock
        label="Report text for Gemini feedback"
        text={REPORT_TEXT}
        note="The report generator fills this in for each engine."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        Google publishes no timeline for Gemini feedback and does not promise that a response will change. A rating
        with a clear reason is a signal to Google, not an instruction it has to follow.
      </p>

      <CaseFile thread="geminiMerge" observed="These two businesses are the same company.">
        An owner found Gemini merging details from their business and another with a similar name. Rating the answers
        down and telling Gemini the two were not affiliated had not helped. A Platinum Product Expert suggested
        checking Business Profile Manager for duplicate or merged notifications, then searching both businesses on
        Google Maps and suggesting edits on the listing that is wrong.
      </CaseFile>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Correcting Gemini in the chat.</strong> In the case above, telling Gemini the businesses were
          unrelated did not fix it.
        </li>
        <li>
          <strong>Reporting from a chat with private content.</strong> The conversation and files go with the feedback.
        </li>
        <li>
          <strong>Report legal issue for an ordinary mistake.</strong> A wrong phone number belongs in feedback.
        </li>
        <li>
          <strong>Asking the Business Profile forum to change Gemini.</strong> In a similar case, a reply there noted
          the forum cannot control AI answers.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <p>
        Gemini is a Google product, so start with the Google data about your business, then the pages that describe
        you. The full routine is in{' '}
        <a href="/fix/ai-confuses-business-with-another">AI is confusing your business with another company</a>.
      </p>
      <ul>
        <li>
          <strong>Your Business Profile.</strong> <Official k="gbpEdit">Edit your profile</Official> so every fact is
          right, and look for duplicate or merged notifications. Google says edits usually appear within 10 minutes and
          sometimes take up to 30 days.
        </li>
        <li>
          <strong>The wrong listing on Maps.</strong> Signed in, use <Official k="mapsEditPlace">Suggest an edit</Official>{' '}
          on the listing that is wrong. All edits are reviewed and changes may take time.
        </li>
        <li>
          <strong>Your website.</strong> Add a <a href="/tools/business-facts-page">facts section</a> with a plain not
          affiliated statement if a similar name is involved.
        </li>
        <li>
          <strong>Your knowledge panel.</strong> If one exists, see{' '}
          <a href="/fix/edit-google-knowledge-panel">how to claim and edit it</a>.
        </li>
      </ul>
    </GuideArticle>
  );
}
