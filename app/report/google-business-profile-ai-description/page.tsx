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

const PATH = '/report/google-business-profile-ai-description';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `The suggested description for [Business name] says [the wrong claim]. This is not correct.
Correct fact: [one sentence, such as: we do not offer X].
Evidence: [link to our website or another page that shows this]`;

const FAQS: Faq[] = [
  {
    q: 'Can I delete the AI description on my Google Business Profile?',
    a: 'You can replace it. Select Edit profile, then Edit next to Description, write your own and select Save. Google says changes usually appear in about 10 minutes and can take up to 30 days.',
  },
  {
    q: 'Can I edit an editorial summary on Google Maps?',
    a: 'No. Editorial summaries are written by Google and cannot be edited. You can report one in the Google Maps app with More, then Report summary. Google only removes editorial summaries that describe services the business does not offer.',
  },
  {
    q: 'Will Google remove a negative summary of my reviews?',
    a: 'Not for being negative. Google says it does not remove summaries for being unclear or negative. It does remove keywords and review snippets associated with an unrelated place, so report one that clearly comes from another business.',
  },
  {
    q: 'Is Suggest description available for every profile?',
    a: 'No. Google says the AI powered description option is available in select regions and languages. Whether or not you see it, you can always write the description yourself.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          A wrong description on your own Business Profile is usually something you replace, not report: you write
          your own. The text you cannot edit, such as summaries on Google Maps, has a report button and narrow rules
          about what Google will take down.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-wrong-services-or-description',
        '/fix/ai-review-summary-wrong',
        '/fix/wrong-business-hours-address-phone',
        '/report/google-ai-overview',
        '/tools/report-pack',
        '/tools/business-facts-page',
      ]}
      sources={['gbpDescription', 'gbpEdit', 'gbpEditsStatus', 'gbpSummaries', 'mapsEditPlace']}
      threads={['gbpDescription', 'gbpServices']}
    >
      <Callout label="Where the button is">
        <ul>
          <li>
            Your own description: <em>Edit profile</em>, then <em>Edit</em> next to <em>Description</em>.
          </li>
          <li>
            An AI suggested description: thumbs down under the <em>Suggested description</em> box, then{' '}
            <em>Report an issue</em>.
          </li>
          <li>
            A summary on Google Maps: in the Maps app, <em>More</em> beside the summary, then <em>Report summary</em>.
          </li>
        </ul>
      </Callout>

      <h2 id="where">Where the report button is, and which text you are looking at</h2>
      <p>
        Google&rsquo;s help page on <Official k="gbpSummaries">business summaries on Google Maps</Official> describes
        three kinds of text, each with its own route:
      </p>
      <ul>
        <li>
          <strong>Business descriptions.</strong> Written by the owner and editable. In select regions and languages,
          Google offers an AI powered <em>Suggest description</em> option.
        </li>
        <li>
          <strong>Editorial summaries.</strong> Written by Google&rsquo;s writers. You cannot edit them; you can
          report them.
        </li>
        <li>
          <strong>Review snippets and Place Topics.</strong> Drawn from customer reviews by an algorithm. If a topic is
          abusive, flag the reviews behind it.
        </li>
      </ul>

      <CaseFile thread="gbpDescription" observed="A description that does not match this business.">
        An owner wanted a wrong AI description taken off their profile and could not reach a person. Community replies
        noted that profiles without their own description often get an AI one, and suggested writing a real
        description, then gathering proof and contacting support if the problem continued.
      </CaseFile>

      <h2 id="steps">The exact steps</h2>
      <HowTo>
        <Step n={1} title="Open your profile in edit mode">
          <p>
            Sign in to the Google Account linked to the profile. On Google Search, go to your Business Profile and
            select <em>Edit profile</em>. In the Google Maps app, tap <em>Business</em> at the bottom right, then{' '}
            <em>Edit profile</em>. Some businesses must verify before changes are made.
          </p>
        </Step>
        <Step n={2} title="Write your own description">
          <p>
            Next to <em>Description</em>, click <em>Edit</em>, enter your description and select <em>Save</em>. Stick
            to what you do and where. If you use <em>Suggest description</em>, Google asks you to review it for
            accuracy, so read every line before saving.
          </p>
        </Step>
        <Step n={3} title="Report a wrong AI suggested description">
          <p>
            Under the <em>Suggested description</em> box, select thumbs down, then <em>Report an issue</em>. Choose{' '}
            <em>Edit business information</em> in the dropdown, explain the problem in <em>Describe your issue</em>,
            add a screenshot if you like, and select <em>Send</em>.
          </p>
        </Step>
        <Step n={4} title="Report a summary on Google Maps">
          <p>
            In the Google Maps app, tap <em>More</em> on the right of the summary, then <em>Report summary</em>. Choose
            a reason, such as <em>Inaccurate</em>, and tap <em>Submit</em>.
          </p>
        </Step>
      </HowTo>

      <h2 id="report-text">Report text to copy and paste</h2>
      <p>
        For the <em>Describe your issue</em> box. Replace the brackets and keep it to one error.
      </p>
      <CopyBlock
        label="Report text for a suggested description"
        text={REPORT_TEXT}
        note="The report generator can size this for other Google feedback boxes too."
      />

      <h2 id="after">What happens after you report</h2>
      <p>
        Your own description goes through Google&rsquo;s normal <Official k="gbpEditsStatus">edit review</Official>:
        usually about 10 minutes, sometimes up to 30 days, with a status of Accepted, Pending or Not approved in{' '}
        <em>Edit profile</em>. A Not approved edit may be open to appeal. Feedback on a suggested description has no
        published timeline.
      </p>
      <p>
        For Maps summaries the rule is narrow. Google says it does not remove summaries for being unclear or negative.
        It only removes keywords and review snippets associated with an unrelated place, and editorial summaries that
        describe services the business does not offer.
      </p>

      <CaseFile thread="gbpServices" observed="Offers services this business does not provide.">
        An owner found an AI services summary on their profile listing work they do not do, and customers were calling
        angry. Replies suggested reporting it from the three dots next to the content, then contacting support if that
        failed. The owner said the three dots report had not worked.
      </CaseFile>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Reporting a summary for being negative.</strong> Google says that is not a reason it removes one.
        </li>
        <li>
          <strong>Trying to edit an editorial summary.</strong> Only the owner description is editable.
        </li>
        <li>
          <strong>Asking for Place Topics.</strong> Google says it cannot create them on demand.
        </li>
        <li>
          <strong>Leaving the description blank.</strong> Community replies say empty profiles often show an AI one.
        </li>
        <li>
          <strong>Sweeping suggested edits.</strong> Google Maps notes that <Official k="mapsEditPlace">edits</Official>{' '}
          trying to significantly change a business may be rejected. Make changes from the account that manages the
          profile.
        </li>
      </ul>

      <h2 id="upstream">What to fix upstream</h2>
      <p>The description is one part of the profile. Fix the facts around it too:</p>
      <ul>
        <li>
          <strong>Services.</strong> See <a href="/fix/ai-wrong-services-or-description">wrong description or services
          list</a>.
        </li>
        <li>
          <strong>Collected info.</strong> Under <em>Edit profile</em>, <em>Collected info</em> shows details Google
          gathered, with source and date. <Official k="gbpEdit">You can delete</Official> entries that are wrong.
        </li>
        <li>
          <strong>Core facts.</strong> Your name must match your real world signage. Check hours, special hours and
          phone numbers with <a href="/fix/wrong-business-hours-address-phone">the listings guide</a>.
        </li>
        <li>
          <strong>Your website.</strong> A plain <a href="/tools/business-facts-page">facts section</a> gives Google
          one clear statement of what you offer.
        </li>
        <li>
          <strong>Reviews.</strong> If a snippet comes from another place, see{' '}
          <a href="/fix/ai-review-summary-wrong">review summary is wrong</a>.
        </li>
      </ul>
    </GuideArticle>
  );
}
