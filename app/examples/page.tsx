import { GuideArticle, guideMetadata, CaseFile, type Faq } from '@/app/_components/guide';

const PATH = '/examples';
export const metadata = guideMetadata(PATH);

const FAQS: Faq[] = [
  {
    q: 'Are these examples verified?',
    a: 'They are public posts, each linked to the original thread. We paraphrase what the poster described and what the replies suggested, but we cannot confirm every detail a poster gives about their own business. Read them as reports from owners, not findings.',
  },
  {
    q: 'Did any of these wrong AI answers get fixed?',
    a: 'One thread records a correction: a Copilot in Bing answer that changed about a day after the owner used the Bing feedback route. That is a single anecdote, not a typical timeline. Several other posters said their reports had changed nothing when they wrote.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          These are real cases posted by business owners in Google&rsquo;s and Microsoft&rsquo;s public help
          communities. Each is paraphrased, the business is not named, and each is dated by the month the thread was
          posted. The replies come mostly from volunteers, so treat their suggestions as advice, not promises.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix',
        '/fix/ai-confuses-business-with-another',
        '/fix/ai-review-summary-wrong',
        '/fix/ai-says-business-closed',
        '/fix/ai-wrong-services-or-description',
        '/fix/ai-overview-wrong-information',
      ]}
      threads={[
        'mixedCompany',
        'geminiMerge',
        'geminiSimilarName',
        'competitorReviews',
        'negativeUnsupported',
        'noContactPoint',
        'closed',
        'gbpDescription',
        'gbpServices',
        'phoneMisattributed',
        'copilotOffMarket',
      ]}
    >
      <h2 id="confused">Confused with another business</h2>
      <p>Two companies with close names get blended into one answer, and one inherits the other&rsquo;s details.</p>

      <CaseFile thread="mixedCompany" observed="This company offers services, areas and prices that belong to another firm.">
        A pest control business found AI information describing a similarly named company: services it does not
        offer, areas it does not serve, pricing that was not its own. The suggestion was to report the answer stating
        the details belong to a different company, verify its own profile, and check directories for the mix up. See{' '}
        <a href="/fix/ai-confuses-business-with-another">AI is confusing your business with another company</a>.
      </CaseFile>

      <CaseFile thread="geminiMerge" observed="Two separate businesses are the same business.">
        Gemini merged details from two businesses with similar names. A thumbs down, and telling Gemini they were not
        affiliated, did not help. A Product Expert suggested checking Business Profile Manager for a duplicate or
        merged listing notice, then searching both on Maps and suggesting edits on the wrong listing. See{' '}
        <a href="/fix/ai-confuses-business-with-another">separating your business from a similar name</a> and{' '}
        <a href="/report/gemini">reporting a Gemini answer</a>.
      </CaseFile>

      <CaseFile thread="geminiSimilarName" observed="This financial company is connected to a similarly named firm.">
        A Google and Gemini description linked a financial company to a similarly named firm in a similar industry.
        They have separate owners, and customers were confused both ways. The reply noted the Business Profile forum
        cannot control AI, and suggested keeping profiles and websites accurate and correcting the error wherever it
        appears. The <a href="/fix/ai-confuses-business-with-another">confused with another company</a> guide covers
        a not affiliated statement.
      </CaseFile>

      <h2 id="reviews">Wrong review summary</h2>

      <CaseFile thread="competitorReviews" observed="Reviews of this business are overwhelmingly negative.">
        An owner, also a Google advertiser, found an AI Overview drawing on reviews from a competitor&rsquo;s site and
        calling the owner&rsquo;s reviews mostly negative. The reply explained that AI Overviews are generated
        automatically, not reviewed by a person, and pointed to feedback. See{' '}
        <a href="/fix/ai-review-summary-wrong">the AI review summary is wrong</a>.
      </CaseFile>

      <CaseFile thread="negativeUnsupported" observed="Customers report problems with professionalism and communication.">
        A company with a 4.8 rating found an AI Overview for its reviews describing problems the cited sources did not
        mention. Weeks of feedback and a legal removal request had not changed it when they posted. See{' '}
        <a href="/fix/ai-review-summary-wrong">the review summary guide</a> and{' '}
        <a href="/fix/ai-defamation">false and damaging AI claims</a>.
      </CaseFile>

      <CaseFile thread="noContactPoint" observed="This business has mixed reviews.">
        A business with only positive reviews was summarized as mixed, using another company&rsquo;s negative reviews.
        A Product Expert said Google has no direct contact point for manually editing AI Overviews, and suggested a
        complete, verified Business Profile, flagging the wrong reviews where they are hosted, and feedback giving the
        business name, what is wrong and what it should say. No instant fix. See{' '}
        <a href="/report/google-ai-overview">how to report a Google AI Overview</a>.
      </CaseFile>

      <h2 id="closed">Shown as closed</h2>

      <CaseFile thread="closed" observed="This business is permanently closed.">
        An owner saw an AI Overview on mobile calling the business permanently closed, with no way to edit it.
        Product Experts said the overview cannot be changed directly, and suggested making sure the website, social
        profiles and directories show it as open, and checking for a closed business with the same name. See{' '}
        <a href="/fix/ai-says-business-closed">AI says your business is closed</a>.
      </CaseFile>

      <h2 id="description">AI description or services wrong</h2>

      <CaseFile thread="gbpDescription" observed="A profile description that does not describe this business.">
        An owner wanted a wrong AI description removed from their Business Profile and could not reach a person.
        Replies explained that profiles without their own description often get an AI one, and suggested writing one,
        gathering proof and contacting support. See{' '}
        <a href="/fix/ai-wrong-services-or-description">the AI description or services list is wrong</a>.
      </CaseFile>

      <CaseFile thread="gbpServices" observed="This business provides services it does not provide.">
        An AI services summary on a Business Profile listed work the business does not do, and angry calls followed.
        The suggestion was to report it from the three dot menu next to the content, then contact support. The owner
        said the three dot report did not work. See{' '}
        <a href="/report/google-business-profile-ai-description">reporting a Business Profile AI description</a>.
      </CaseFile>

      <h2 id="contact">Wrong contact details</h2>

      <CaseFile thread="phoneMisattributed" observed="This phone number belongs to a former client company.">
        Searches for a former client returned this business&rsquo;s phone number, taken from an old portfolio page, so
        misdirected calls kept coming. Repeated feedback had not changed it. A Product Expert said there is no published
        feedback threshold, guarantee or timeline, and suggested clearer context on the portfolio page, feedback with
        screenshots, the outdated content tool and consistent contact markup. See{' '}
        <a href="/fix/ai-overview-wrong-information">Google AI Overview has wrong information</a>.
      </CaseFile>

      <h2 id="resolved">A case that was resolved</h2>

      <CaseFile thread="copilotOffMarket" observed="This house for sale is off the market.">
        Copilot in Bing said a house listed for sale was off the market. An answer on the thread suggested confirming
        every listing was active, reporting through the result&rsquo;s menu and the Bing Feedback link with the active
        listing link, and
        the Content Removal Tool if that failed. The owner used the feedback route and it was corrected about a day
        later: one anecdote, not a typical timeline. See{' '}
        <a href="/report/copilot-bing">reporting wrong information in Copilot and Bing</a>.
      </CaseFile>

      <h2 id="common">What the cases have in common</h2>
      <ul>
        <li>
          <strong>No report overrides the AI.</strong> Feedback and even legal requests are inputs. Several owners said
          their reports had changed nothing when they posted.
        </li>
        <li>
          <strong>The fix starts at the source.</strong> A similar name, a stale listing, an old page or reviews hosted
          elsewhere sit behind most of these errors. Fix those, then send one precise report with the correct fact and
          a link.
        </li>
        <li>
          <strong>There is no one to call.</strong> Volunteers explain across these threads that the answer cannot be
          edited directly, and one says outright that Google has no direct contact point for it.
        </li>
      </ul>
      <p>
        If one of these matches what you see, start with <a href="/fix">the fix finder</a> or{' '}
        <a href="/report">the report guides</a>.
      </p>
    </GuideArticle>
  );
}
