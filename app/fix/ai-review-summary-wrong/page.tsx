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

const PATH = '/fix/ai-review-summary-wrong';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `The review summary for the search "[your search]" describes [Business name] of [town] as [the claim].
[Choose one:] The reviews quoted belong to [Other name] of [their town], a different business: [link to their review page].
[Or:] The cited sources [links] do not contain this claim.
Our Business Profile shows [rating] from [number] reviews: [link to your profile]`;

const FAQS: Faq[] = [
  {
    q: 'Will Google remove a negative AI review summary?',
    a: 'Not for being negative. Google says it does not remove Maps summaries for being unclear or negative, and it only removes keywords and review snippets associated with an unrelated place. A summary that reflects genuine reviews of your business will stay; the way to change it is to respond to reviews and fix the issues behind them.',
  },
  {
    q: 'Can an AI summary use another company’s reviews?',
    a: 'Yes, it happens. Public threads in Google’s Search Community describe AI Overviews calling a business’s reviews negative using reviews that belonged to a competitor or another company. That is a misattribution, and it is the kind of error worth reporting with links to both businesses’ review pages.',
  },
  {
    q: 'What evidence should I include in a report?',
    a: 'A screenshot of the summary with the search visible, the date, a link to your own Business Profile showing your rating and review count, and either a link to the other company’s review page that contains the quoted complaints or a note that the cited sources do not contain the claim.',
  },
  {
    q: 'Should I get more positive reviews to change the summary?',
    a: 'Asking customers for honest reviews is normal, but Google Maps content policies do not allow offering incentives for reviews, selectively asking only happy customers, or posting content that does not reflect a genuine experience. Reviews gained that way can be removed and do not fix a misattribution.',
  },
  {
    q: 'Is a false AI review summary defamation?',
    a: 'That is a legal question that depends on the facts and where you are. Google’s legal troubleshooter has a route for content in AI Overviews and AI Mode, including defamation of a business. Speak to a lawyer before filing. This is not legal advice.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          When an AI summary says your reviews are poor, the first job is to work out why. If it is using another
          company&rsquo;s reviews, or making claims its own sources do not support, you can report that with evidence.
          If it reflects real reviews of your business, disputing it will not work, and fixing the causes will.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-confuses-business-with-another',
        '/report/google-ai-overview',
        '/report/google-business-profile-ai-description',
        '/tools/report-pack',
        '/fix/ai-defamation',
        '/examples',
      ]}
      sources={['gbpSummaries', 'aioHelp', 'gbpEdit', 'gbpEditsStatus', 'mapsEditPlace', 'googleLegal']}
      threads={['competitorReviews', 'noContactPoint', 'negativeUnsupported']}
    >
      <CaseFile thread="competitorReviews" observed="Reviews of this business are overwhelmingly negative.">
        An owner found an AI Overview describing their reviews as overwhelmingly negative, drawing on reviews from a
        competitor&rsquo;s website. They asked, as an advertiser too, how to correct or appeal it. The reply explained
        that AI Overviews are generated automatically rather than reviewed by people, and pointed to the same feedback
        option available to everyone.
      </CaseFile>

      <Callout label="The short answer">
        <ol>
          <li>Record the summary and open every source it cites.</li>
          <li>Sort the problem: someone else&rsquo;s reviews, a claim the sources do not support, or genuine reviews.</li>
          <li>For the first two, gather links as evidence and report with neutral text.</li>
          <li>For genuine reviews, respond publicly and fix the issues. Do not dispute them.</li>
          <li>If a claim is false and damaging, speak to a lawyer about the legal routes.</li>
        </ol>
      </Callout>

      <h2 id="sort">First, work out which kind of wrong it is</h2>
      <h3>1. It uses another company&rsquo;s reviews</h3>
      <p>
        The complaints quoted or summarized are about a different business, often one with a similar name or in the
        same trade. This is a misattribution, and it is reportable. Your evidence is the other company&rsquo;s review
        page containing those complaints, next to your own profile rating.
      </p>
      <h3>2. It says things its sources do not support</h3>
      <p>
        The summary makes a claim, but the pages it cites do not contain it. Say exactly that in your feedback, with
        the links. It is the most concrete thing a reviewer can check.
      </p>
      <h3>3. It reflects genuine reviews of your business</h3>
      <p>
        If real customers wrote the criticism, the summary is doing its job, even if the wording feels harsh. Google
        says it does not remove <Official k="gbpSummaries">Maps summaries</Official> for being unclear or negative.
        The route here is responding to reviews and fixing what caused them.
      </p>

      <CaseFile thread="noContactPoint" observed="Customers leave mixed reviews.">
        A business with only positive reviews saw an AI summary describe its reviews as mixed. The negative ones
        belonged to a different company. A Gold Product Expert explained that Google has no direct contact point for
        editing AI Overviews, and suggested completing and verifying the Business Profile, tracking down where the
        wrong reviews came from and flagging them on that platform, and sending feedback naming the business, what was
        wrong and what it should say. There was no instant fix.
      </CaseFile>

      <h2 id="steps">When the review summary is wrong: step by step</h2>
      <HowTo>
        <Step n={1} title="Record the summary and its sources">
          <p>
            Screenshot the summary with the search visible, often &ldquo;[your business] reviews&rdquo;, and note the
            date and device. Open every cited source. For each, note whether it is about you, about another business,
            or does not mention the claim. The <a href="/tools/report-pack">AI error report generator</a> keeps a dated
            log.
          </p>
        </Step>
        <Step n={2} title="Gather evidence you can link to">
          <p>
            Collect the link to your own Business Profile showing your rating and review count. If another
            company&rsquo;s reviews are involved, find the page where those reviews live and note that company&rsquo;s
            name and town. Stick to facts you can show; leave out opinions about the other business.
          </p>
        </Step>
        <Step n={3} title="Fix the source of misattributed reviews">
          <p>
            If a directory or review site has attached another company&rsquo;s reviews to your listing, flag it with
            that platform and ask for the listings to be separated. On Google Maps, if a listing mixes your details with
            another business, use <Official k="mapsEditPlace">Suggest an edit</Official> for factual corrections. Make
            sure your own <Official k="gbpEdit">Business Profile</Official> is complete and verified. If the two
            businesses are blended beyond reviews, follow our guide to{' '}
            <a href="/fix/ai-confuses-business-with-another">AI confusing your business with another</a>.
          </p>
        </Step>
        <Step n={4} title="Report a Maps summary tied to an unrelated place">
          <p>
            Google says it removes keywords and review snippets that have been associated with an unrelated place. In
            the Google Maps app, tap <em>More</em> on the right of the summary, then <em>Report summary</em>, choose a
            reason such as <em>Inaccurate</em>, and tap <em>Submit</em>.
          </p>
        </Step>
        <Step n={5} title="Send feedback on the AI answer">
          <p>
            On a Google AI Overview, select the thumbs down icon, then <em>Report a problem</em>, and add details, as
            described on <Official k="aioHelp">Google&rsquo;s AI Overviews help page</Official>. Keep to one problem:
            misattributed reviews, or a claim the sources do not support. Our{' '}
            <a href="/report/google-ai-overview">AI Overview report guide</a> covers the other engines too.
          </p>
          <CopyBlock
            label="Report text to adapt"
            text={REPORT_TEXT}
            note="Replace everything in brackets and keep only the line that applies."
          />
        </Step>
        <Step n={6} title="If the reviews are genuine, respond and fix the cause">
          <p>
            Reply publicly and calmly to the reviews behind the summary, and fix what they describe: slow replies,
            missed appointments, unclear pricing. Keep asking customers for honest reviews in the normal way. Google
            Maps content policies do not allow offering incentives for reviews or selectively asking only happy
            customers, so never buy reviews or reward people for positive ones. If you believe a specific review is fake
            or breaks those policies, flagging that review is a separate process from reporting a summary.
          </p>
        </Step>
        <Step n={7} title="Check again every week">
          <p>
            Repeat the same search weekly and log the result. A summary can shift as new reviews and sources appear, so
            note what changed and when.
          </p>
        </Step>
      </HowTo>

      <CaseFile thread="negativeUnsupported" observed="Customers report problems with professionalism and communication.">
        A company rated 4.8 found an AI Overview for its reviews describing complaints about professionalism and
        communication, yet the cited sources did not contain them. Weeks of feedback and a legal removal request had not
        changed it at the time of posting. A report is an input, not a guarantee.
      </CaseFile>

      <h2 id="damaging">If the summary is false and damaging</h2>
      <p>
        When a summary makes a specific false claim that harms your business, feedback may not be enough. Google&rsquo;s{' '}
        <Official k="googleLegal">legal reporting troubleshooter</Official> has a route for content generated in AI
        Overviews and AI Mode, including defamation of a business. A legal report is separate from feedback and is a
        legal step: speak to a lawyer first. Our guide to <a href="/fix/ai-defamation">false and damaging AI claims</a>{' '}
        covers preserving evidence. This is not legal advice.
      </p>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Disputing genuine reviews.</strong> Google says it does not remove summaries for being negative.
        </li>
        <li>
          <strong>Buying or rewarding reviews.</strong> It breaks Google Maps policies and does not fix a
          misattribution.
        </li>
        <li>
          <strong>Mass reporting.</strong> Many identical reports add no new evidence.
        </li>
        <li>
          <strong>Attacking the other company.</strong> Neutral facts and links are what a reviewer can check.
        </li>
        <li>
          <strong>Services that promise removal.</strong> No one outside these companies can edit their summaries.
        </li>
      </ul>

      <h2 id="timeline">How long it takes</h2>
      <p>
        No company publishes a timeline for AI review summaries to change after a report. Business Profile edits
        usually take about 10 minutes and sometimes up to 30 days, but summaries and AI Overviews follow their own
        schedule, which is not documented. Keep your evidence log, confirm any change with a fresh search, and report
        again only when you have something new to show.
      </p>
    </GuideArticle>
  );
}
