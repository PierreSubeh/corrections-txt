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

const PATH = '/fix/ai-says-business-closed';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `For the search "[your search]", the answer says [Business name] in [town] is [permanently / temporarily] closed.
This is not correct. We are open at [address or service area], [days and hours].
Evidence: [link to your Business Profile] and [link to your website hours page]
[If relevant: the closed listing is (Other name) of (their town), a different business.]`;

const FAQS: Faq[] = [
  {
    q: 'Why does Google AI say my business is permanently closed?',
    a: 'The usual sources are a listing marked closed: your own profile, a duplicate or old location, or a different business with the same or a similar name that really did close. Old directory pages and articles can also carry a closure forward. Find which one the answer is drawing on before you report it.',
  },
  {
    q: 'Can I change the AI Overview to say my business is open?',
    a: 'No. There is no way for a business to edit an AI Overview, and Product Experts in Google’s community have said so. You can correct the listings and pages that say closed, then send feedback on the overview from the search that shows the error.',
  },
  {
    q: 'How do I mark a place as reopened on Google Maps?',
    a: 'Sign in, search for the place marked closed, select Suggest an edit, then Operating status changed, then Reopen, and submit. Google reviews the suggestion before it shows. If you own the business, also check the status and hours in your own Business Profile.',
  },
  {
    q: 'A different business with the same name closed. Should I mark it open?',
    a: 'No. If that business really closed, its listing is correct. Leave it alone and make your own business easy to tell apart instead: a complete Business Profile, current hours on your website, and a plain statement that you are not affiliated with the closed business.',
  },
  {
    q: 'How long until AI answers show my business as open?',
    a: 'There is no published timeline for AI answers. Google says Business Profile edits usually show in about 10 minutes and can take up to 30 days, and Maps suggestions are reviewed before they appear. How fast each AI answer catches up is not documented.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          An AI answer that calls an open business closed usually traces back to a listing somewhere that says closed:
          yours, an old or duplicate one, or a different business with the same name. Find that listing first, correct
          what is actually wrong, then report the answer with evidence that you are open.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/wrong-business-hours-address-phone',
        '/fix/ai-confuses-business-with-another',
        '/report/google-ai-overview',
        '/report/copilot-bing',
        '/tools/report-pack',
        '/tools/business-facts-page',
      ]}
      sources={[
        'gbpEdit',
        'gbpEditsStatus',
        'mapsReopenClosed',
        'mapsEditPlace',
        'bingPlaces',
        'bingConcern',
        'appleBusiness',
        'appleLocationAccuracy',
        'aioHelp',
        'urlInspection',
      ]}
      threads={['closed']}
    >
      <CaseFile thread="closed" observed="This business is permanently closed.">
        An owner searching on a phone saw an AI Overview stating their business had closed for good, and found no
        option to edit it. Product Experts replied that the overview itself cannot be changed. Their advice was to make
        sure the website, social profiles and directories all say the business is open, and to look for another
        business with the same name that is listed as permanently closed.
      </CaseFile>

      <Callout label="The short answer">
        <ol>
          <li>Check your own Business Profile is not marked closed and your hours are current.</li>
          <li>Search Google Maps for duplicate, old location or same name listings marked closed.</li>
          <li>On a listing of yours that is wrongly closed, suggest a reopen edit.</li>
          <li>Update Bing Places, Apple Business, your website and your social profiles.</li>
          <li>Report the AI answer with a link to proof you are open, then check weekly.</li>
        </ol>
      </Callout>

      <h2 id="why">Where a wrong closed label comes from</h2>
      <p>AI answers repeat what listings and pages say. A closed label usually comes from one of these:</p>
      <ul>
        <li>
          <strong>Your own profile.</strong> A closure set during a renovation or holiday that was never undone, or
          special hours that make you look shut on certain days.
        </li>
        <li>
          <strong>A duplicate or old location.</strong> A second listing for your business, or the listing for a
          previous address, marked closed.
        </li>
        <li>
          <strong>A different business with the same name.</strong> It really closed, and the answer applies that to
          you.
        </li>
        <li>
          <strong>Old pages.</strong> A directory entry or news item about a closure, a move or a sale.
        </li>
      </ul>

      <h2 id="steps">When AI says you are closed: step by step</h2>
      <HowTo>
        <Step n={1} title="Record the answer">
          <p>
            Screenshot the answer with the search or prompt visible, and note the engine, date and device. Open any
            sources it links to and note which ones say closed. The{' '}
            <a href="/tools/report-pack">AI error report generator</a> keeps a dated log.
          </p>
        </Step>
        <Step n={2} title="Check your own Business Profile status and hours">
          <p>
            Sign in to the account that manages your{' '}
            <Official k="gbpEdit">Google Business Profile</Official> and select <em>Edit profile</em>. In the hours
            section, Google lets you set main hours or mark the business closed, and add special hours for holidays or
            other temporary periods. Make sure the business is not marked closed and that no old special hours remain.
          </p>
          <p>
            Google also says that if it receives reports that your information is not accurate, it might update your
            profile, and you get a notification and an alert in <em>Edit profile</em>. Look for one. Your own edits
            usually show within about 10 minutes and can take up to 30 days, according to Google&rsquo;s page on{' '}
            <Official k="gbpEditsStatus">what happens to profile edits</Official>.
          </p>
        </Step>
        <Step n={3} title="Look for a duplicate or old listing marked closed">
          <p>
            Search Google Maps for your business name, your phone number and any previous address. If you find a
            second listing for your current business that is marked closed, that is a likely source. If the listing is
            for a location you really left, closed may be accurate for that address; in that case make sure your current
            profile has the new address rather than reopening the old one. Moving after verification means verifying
            again.
          </p>
        </Step>
        <Step n={4} title="Reopen a listing that is wrongly marked closed">
          <p>
            On a listing that is marked closed but is really open, follow{' '}
            <Official k="mapsReopenClosed">Google Maps&rsquo; steps to mark a place reopened</Official>: signed in,
            search for the place, select <em>Suggest an edit</em>, then <em>Operating status changed</em>, then{' '}
            <em>Reopen</em>, and submit. Google reviews these edits, so it can take some time to show. The same help
            page asks people not to mark a place open or closed based on its hours: closure means whether the business
            still operates.
          </p>
        </Step>
        <Step n={5} title="If a different business with the same name closed">
          <p>
            Leave its listing alone; it is correct. Your job is to make your business distinct. Complete your profile,
            publish your address or service area and hours on your website, and add a line saying you are not
            affiliated with the closed business. Our guide to{' '}
            <a href="/fix/ai-confuses-business-with-another">AI confusing your business with another</a> covers this in
            detail.
          </p>
        </Step>
        <Step n={6} title="Update Bing Places and Apple Business">
          <p>
            Microsoft directs business information corrections to Bing Places. Sign in to{' '}
            <Official k="bingPlaces">Bing Places for Business</Official>, select your listing and check that the status
            and hours are right. For Apple Maps, sign in to <Official k="appleBusiness">Apple Business</Official>. Apple says
            customers can report issues from a place card, and Apple may edit your name, status or hours after review
            and email your organization. Those changes appear under <em>Brands</em>, then <em>Locations</em>, where{' '}
            <em>Looks Good</em> accepts them, so review any closure there before you accept it. Details are on{' '}
            <Official k="appleLocationAccuracy">Apple&rsquo;s location accuracy page</Official>.
          </p>
        </Step>
        <Step n={7} title="Say you are open on your website and social profiles">
          <p>
            Put your current hours on your website, ideally in a short{' '}
            <a href="/tools/business-facts-page">facts section</a> with your address or service area and phone. Post a
            recent update on your main social profiles. If an old page on your site mentions a closure, add a dated line
            saying you are open. Then ask Google to recrawl the page with the{' '}
            <Official k="urlInspection">URL Inspection tool</Official>.
          </p>
        </Step>
        <Step n={8} title="Report the answer">
          <p>
            In a Google AI Overview, select the thumbs down icon, then <em>Report a problem</em>, and add details. For
            Bing results, Microsoft points to the <em>Feedback</em> link at the bottom of the page, as described in its{' '}
            <Official k="bingConcern">guide to reporting a concern</Official>. Other engines are covered in our{' '}
            <a href="/report/google-ai-overview">AI Overview</a>, <a href="/report/copilot-bing">Copilot and Bing</a>,{' '}
            <a href="/report/gemini">Gemini</a>, <a href="/report/chatgpt">ChatGPT</a> and{' '}
            <a href="/report/perplexity">Perplexity</a> guides.
          </p>
          <CopyBlock
            label="Report text to adapt"
            text={REPORT_TEXT}
            note="Replace everything in brackets. Report from the exact search that shows the closed label."
          />
        </Step>
        <Step n={9} title="Check again every week">
          <p>
            Repeat the same searches weekly, on mobile and desktop, and log the result. If the closed label returns,
            look for a listing or page you missed before reporting again.
          </p>
        </Step>
      </HowTo>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Reopening a listing that really closed.</strong> An old address you left, or another business that
          shut, should stay closed. False edits confuse the data further.
        </li>
        <li>
          <strong>Creating a new profile.</strong> A fresh listing for the same business adds a duplicate rather than
          fixing the old one.
        </li>
        <li>
          <strong>Telling the chatbot you are open.</strong> Correcting Gemini or ChatGPT in a chat does not change
          what other people see.
        </li>
        <li>
          <strong>Mass reporting.</strong> Many identical reports from staff and friends add no new evidence.
        </li>
        <li>
          <strong>Paying for removal.</strong> No one outside these companies can edit their AI answers.
        </li>
      </ul>

      <h2 id="timeline">How long it takes</h2>
      <p>
        No company publishes a timeline for AI answers to reflect a reopened business. Google documents only the
        inputs: Business Profile edits usually take about 10 minutes and sometimes up to 30 days, and Maps suggestions
        are reviewed before they appear. If your hours, address or phone are also wrong, fix those in the same pass with
        our guide to <a href="/fix/wrong-business-hours-address-phone">wrong hours, address or phone</a>. Keep logging,
        and treat a change as confirmed only after a fresh search shows it.
      </p>
    </GuideArticle>
  );
}
