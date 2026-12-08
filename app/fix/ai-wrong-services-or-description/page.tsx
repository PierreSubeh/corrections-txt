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

const PATH = '/fix/ai-wrong-services-or-description';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `The [description / summary / answer] for [Business name] in [town] says we offer [wrong service].
We do not offer this. We offer [your real services, briefly].
Evidence: [link to your website services page] and [link to your Business Profile]
[Where seen: Business Profile / Google Maps summary / AI Overview for the search "your search"]`;

const FAQS: Faq[] = [
  {
    q: 'Why does my Google Business Profile have an AI description I did not write?',
    a: 'Google offers an AI feature that can suggest a description from your profile and other sources such as your website. In a Business Profile Community thread, volunteers noted that profiles without an owner written description often end up with a generated one. Writing your own description in Edit profile is the direct fix.',
  },
  {
    q: 'Can I edit a Google Maps editorial summary?',
    a: 'No. Google says editorial summaries are written by its own writers and cannot be edited. Google does remove an editorial summary that describes services the business does not offer. Report it in the Google Maps app with More, then Report summary.',
  },
  {
    q: 'Will Google remove a summary that is vague or unflattering?',
    a: 'No. Google says it does not remove summaries for being unclear or negative. It only removes keywords and review snippets associated with an unrelated place, and editorial summaries that describe services the business does not offer.',
  },
  {
    q: 'Should I list services I do not offer so the AI stops guessing?',
    a: 'No. List only what you offer on your profile. On your own website, a short line naming common services you do not offer is fine and helps customers and engines alike.',
  },
  {
    q: 'How long does a new Business Profile description take to show?',
    a: 'Google says description changes usually take about 10 minutes and in some cases up to 30 days. Summaries on Maps and AI answers elsewhere have no published timeline.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          If Google describes your business wrongly or lists services you do not offer, the fix depends on which text
          it is. Some you can replace yourself in minutes, some you can only report, and AI answers elsewhere follow
          whatever your profile and website say. Start with the parts you control.
        </>
      }
      faqs={FAQS}
      related={[
        '/report/google-business-profile-ai-description',
        '/fix/ai-confuses-business-with-another',
        '/tools/business-facts-page',
        '/tools/report-pack',
        '/report/google-ai-overview',
        '/fix/ai-review-summary-wrong',
      ]}
      sources={['gbpDescription', 'gbpEdit', 'gbpEditsStatus', 'gbpSummaries', 'urlInspection', 'aioHelp']}
      threads={['gbpDescription', 'gbpServices']}
    >
      <CaseFile thread="gbpDescription" observed="A description of this business that gets what it does wrong.">
        An owner wanted a generative AI description removed from their Business Profile because it was wrong and
        costing them customers, and could not find a person at Google to talk to. Community members explained that
        profiles without their own description often receive a generated one, and that writing their own was the way
        to replace it, with evidence ready if they needed to contact support.
      </CaseFile>

      <Callout label="The short answer">
        <ol>
          <li>Work out which text is wrong: your profile description, your services, or a Maps summary.</li>
          <li>Write your own description in Edit profile. Review any AI suggestion before you use it.</li>
          <li>Keep your services list to what you actually offer.</li>
          <li>Report a Maps editorial summary that lists services you do not offer.</li>
          <li>Publish a clear services list on your website, then report AI answers that still repeat the error.</li>
        </ol>
      </Callout>

      <h2 id="which-text">Which text is wrong?</h2>
      <p>
        Google&rsquo;s help page on <Official k="gbpSummaries">business summaries on Google Maps</Official> describes
        three kinds of short text, and each has a different fix:
      </p>
      <ul>
        <li>
          <strong>Business description.</strong> Shown in the From the business section. You can edit it.
        </li>
        <li>
          <strong>Editorial summary.</strong> A phrase written by Google&rsquo;s writers for popular places. It cannot be
          edited, but it can be reported.
        </li>
        <li>
          <strong>Review snippets and Place Topics.</strong> Built from your customers&rsquo; reviews by an algorithm.
          If a summary of reviews is the problem, see our guide to{' '}
          <a href="/fix/ai-review-summary-wrong">a wrong review summary</a>.
        </li>
      </ul>
      <p>
        Separately, a services list on your profile, or an AI Overview or Gemini answer, may repeat the same wrong
        services. Fixing the profile and your website first gives those answers the right facts to draw on.
      </p>

      <CaseFile thread="gbpServices" observed="Offers services this business does not provide.">
        An owner found an AI generated summary on their profile listing services they never provided, and began
        getting angry calls from people expecting them. A community member suggested reporting it from the three
        dot menu beside the content and contacting support if that failed. The owner said the report option had
        not worked for them.
      </CaseFile>

      <h2 id="steps">Fixing a wrong description or services list: step by step</h2>
      <HowTo>
        <Step n={1} title="Record where the wrong text appears">
          <p>
            Screenshot it on Search and in the Google Maps app, and note the date. Write down exactly which services or
            claims are wrong and what the correct version is. The{' '}
            <a href="/tools/report-pack">AI error report generator</a> keeps a dated log.
          </p>
        </Step>
        <Step n={2} title="Write your own Business Profile description">
          <p>
            Following Google&rsquo;s <Official k="gbpDescription">description help page</Official>: go to your
            Business Profile, select <em>Edit profile</em>, click <em>Edit</em> next to Description, enter your text and
            select <em>Save</em>. Google says changes usually take about 10 minutes to show and in some cases up to 30
            days.
          </p>
          <p>
            Keep it factual: what you offer, what sets you apart, a line of history, and where you work. Google&rsquo;s
            summaries page says descriptions should focus on the business rather than promotions, prices or sales.
          </p>
        </Step>
        <Step n={3} title="Review any AI suggested description before you use it">
          <p>
            In the same Description editor, some owners see <em>Suggest description</em>, which drafts text from your
            profile and other sources such as your website. It is available only in select regions and languages.
            Google says to review it for accuracy. Select <em>Try again</em> for a different draft or <em>Use</em> to
            accept one, then correct anything wrong before you save.
          </p>
          <p>
            If a suggestion is inaccurate, select the thumbs down icon under the <em>Suggested description</em> box,
            then <em>Report an issue</em>, choose <em>Edit business information</em> from the dropdown, explain the
            problem in <em>Describe your issue</em>, add a screenshot if useful, and select <em>Send</em>.
          </p>
        </Step>
        <Step n={4} title="Correct your services list">
          <p>
            In <em>Edit profile</em>, Google&rsquo;s <Official k="gbpEdit">profile editing page</Official> describes a
            menu and services editor, marked limited availability, for keeping services and prices accurate. Remove
            anything you do not offer and add what is missing. Check your primary category too: Google asks for the
            category that best matches your main business, and warns against using categories as keywords.
          </p>
        </Step>
        <Step n={5} title="Report a Maps summary that lists services you do not offer">
          <p>
            Editorial summaries cannot be edited. Google does say it removes editorial summaries that describe services
            the business does not offer. In the Google Maps app, tap <em>More</em> on the right of the summary, then{' '}
            <em>Report summary</em>, select a reason such as <em>Inaccurate</em>, and tap <em>Submit</em>. Google also
            says it does not remove summaries for being unclear or negative, so keep reports to services that are
            actually wrong.
          </p>
        </Step>
        <Step n={6} title="Publish what you do and do not offer on your website">
          <p>
            Add a plain services list to your website: each service in a short line, the area you serve, and a sentence
            for the common mix ups, such as &ldquo;We do not offer [service].&rdquo; The{' '}
            <a href="/tools/business-facts-page">business facts page generator</a> builds a facts section with markup
            you can paste in. After publishing, ask Google to recrawl the page with the{' '}
            <Official k="urlInspection">URL Inspection tool</Official>.
          </p>
        </Step>
        <Step n={7} title="Report AI answers that still repeat the wrong services">
          <p>
            If an AI Overview or another engine still lists the wrong services after your profile and site are fixed,
            send feedback from that answer. On an AI Overview, select the thumbs down icon, then{' '}
            <em>Report a problem</em>. Our <a href="/report/google-business-profile-ai-description">Business Profile
            report guide</a> has every route in one place. If a wrong profile summary remains and the report option
            fails, Google&rsquo;s Business Profile help pages include a <em>Contact us</em> option; have your
            screenshots and website link ready.
          </p>
          <CopyBlock
            label="Report text to adapt"
            text={REPORT_TEXT}
            note="Replace everything in brackets. One wrong service per report is easier to act on."
          />
        </Step>
        <Step n={8} title="Check again every week">
          <p>
            Look at your profile on Search and Maps weekly and log what you see. If a wrong service returns, check
            whether your category, website or a directory still mentions it before reporting again.
          </p>
        </Step>
      </HowTo>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Leaving the description empty.</strong> Community volunteers noted that profiles without their own
          description often get a generated one. Write yours.
        </li>
        <li>
          <strong>Using an AI suggestion without reading it.</strong> Google itself says to review it for accuracy.
        </li>
        <li>
          <strong>Extra categories as keywords.</strong> Google warns against it, and a category that does not fit your
          business describes it wrongly.
        </li>
        <li>
          <strong>Reporting a summary because it is vague or unflattering.</strong> Google says it does not remove
          summaries for those reasons.
        </li>
        <li>
          <strong>Asking Google to write a new summary.</strong> Google does not document any way to request one.
        </li>
      </ul>

      <h2 id="timeline">How long it takes</h2>
      <p>
        Your own description and services are the fastest part: Google says profile changes usually take about 10
        minutes and in some cases up to 30 days, and its page on{' '}
        <Official k="gbpEditsStatus">profile edit statuses</Official> explains accepted, pending and not approved edits.
        Reported Maps summaries and AI answers have no published timeline, and no report guarantees a change. Keep
        your log and confirm each change with a fresh look.
      </p>
    </GuideArticle>
  );
}
