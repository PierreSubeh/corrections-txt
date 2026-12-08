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

const PATH = '/fix/wrong-business-hours-address-phone';
export const metadata = guideMetadata(PATH);

const EDIT_NOTE = `This listing shows [the wrong detail] for [Business name].
The correct [hours / address / phone number] is [correct detail].
Proof: [link to your website contact page or verified profile]`;

const FAQS: Faq[] = [
  {
    q: 'How do I update company information on Google?',
    a: 'Sign in to the Google Account that manages your Business Profile, search for your business or open the Google Maps app, select Edit profile, change the details and save. Google reviews edits; most appear within about 10 minutes, and some take up to 30 days.',
  },
  {
    q: 'How do I contact Google to change business information?',
    a: 'For your own listing, the edit itself is the request: make the change in Edit profile. If an edit is not approved or you cannot access the profile, the Google Business Profile Help Center has a Contact us option. For a listing you do not manage, use Suggest an edit in Google Maps.',
  },
  {
    q: 'Why did Google change my business hours back?',
    a: 'Google says it may update a profile when it receives reports that the information is not accurate, and it notifies you with an alert in Edit profile. Check that alert, confirm your hours match your website and signage, and edit again. Keeping the same hours everywhere reduces conflicting reports.',
  },
  {
    q: 'Bing has the wrong address for my business. How do I fix it?',
    a: 'Microsoft directs business owners to Bing Places for Business, now at bing.com/forbusiness, to add or correct business information. For problems on the map itself, Bing Maps pages have a Feedback link at the bottom. Microsoft does not publish a timeline for either.',
  },
  {
    q: 'Apple Maps has my business hours wrong. What do I do?',
    a: 'Manage your place card in Apple Business, formerly Apple Business Connect, at business.apple.com. Apple also reviews reports from customers and may edit your hours or status, then emails your organization so you can review the change under Brands, then Locations.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          When an AI answer gets your hours, address or phone number wrong, it is usually repeating a listing. Correct
          the listings first, in the order below, and every engine that reads them has the right detail to copy.
        </>
      }
      faqs={FAQS}
      related={[
        '/tools/business-facts-page',
        '/fix/ai-says-business-closed',
        '/fix/ai-confuses-business-with-another',
        '/report/google-business-profile-ai-description',
        '/report/copilot-bing',
        '/tools/report-pack',
      ]}
      sources={[
        'gbpEdit',
        'gbpEditsStatus',
        'mapsEditPlace',
        'mapsReportBusiness',
        'bingConcern',
        'bingFeedback',
        'bingPlaces',
        'appleBusiness',
        'appleLocationAccuracy',
        'urlInspection',
      ]}
      threads={['phoneMisattributed']}
    >
      <Callout label="The order that works">
        <ol>
          <li>Google Business Profile: edit your own listing.</li>
          <li>Bing Places for Business: the listing Bing and Copilot read.</li>
          <li>Apple Business: the place card Apple Maps and Siri show.</li>
          <li>Your website and social profiles: the same details, word for word.</li>
          <li>Old or duplicate listings you do not control: suggest edits with proof.</li>
          <li>Only then, report any AI answer that still has it wrong.</li>
        </ol>
      </Callout>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Where it is wrong</th>
              <th>Where you fix it</th>
              <th>Published timeline</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Google Search, Google Maps, Gemini</td>
              <td>Google Business Profile, Edit profile</td>
              <td>Usually about 10 minutes, up to 30 days (Google)</td>
            </tr>
            <tr>
              <td>Bing, Bing Maps, Copilot</td>
              <td>Bing Places for Business</td>
              <td>None published</td>
            </tr>
            <tr>
              <td>Apple Maps, Siri</td>
              <td>Apple Business</td>
              <td>None published; changes are reviewed</td>
            </tr>
            <tr>
              <td>ChatGPT, Perplexity</td>
              <td>The pages they cite, usually your site and listings</td>
              <td>None published</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="google">Google has wrong information about your business: how to correct it</h2>
      <p>
        Your Google Business Profile is the listing Google Search and Google Maps show, and Google&rsquo;s AI features
        lean on it. Google&rsquo;s instructions are in <Official k="gbpEdit">Edit your Business Profile</Official>.
      </p>
      <HowTo>
        <Step n={1} title="Sign in to the right Google Account">
          <p>
            Use the Google Account linked to your Business Profile. Some businesses must verify the profile before
            they can change anything. If nobody on your team can find the account, that is the first thing to solve.
          </p>
        </Step>
        <Step n={2} title="Open Edit profile">
          <p>
            On Google Search, go to your Business Profile and select <em>Edit profile</em>. In the Google Maps app, tap{' '}
            <em>Business</em> at the bottom right, then <em>Edit profile</em>.
          </p>
        </Step>
        <Step n={3} title="Correct the detail">
          <ul>
            <li>
              <strong>Hours:</strong> set your main hours, then special hours for holidays and temporary changes, and
              more hours if parts of the business keep different times.
            </li>
            <li>
              <strong>Address:</strong> enter the full address as customers find it. If you moved after verifying,
              Google says you must verify again. Service area businesses can hide the address and list areas served.
            </li>
            <li>
              <strong>Phone:</strong> set the primary number. You can add up to two more.
            </li>
          </ul>
        </Step>
        <Step n={4} title="Save, then check the status">
          <p>
            Google reviews every edit. In{' '}
            <Official k="gbpEditsStatus">Understand what happens to your Business Profile edits</Official>, Google
            lists three states: Accepted, Not approved and Pending. Most edits take about 10 minutes, some take up to
            30 days. A rejected edit may be eligible for appeal.
          </p>
        </Step>
        <Step n={5} title="Look for changes Google made itself">
          <p>
            Google says it may update your profile when it receives reports that your information is wrong, and it
            shows an alert in Edit profile when it does. In some regions it also collects details through automated
            calls or messages; open <em>Edit profile</em>, then <em>Collected info</em>, to review what was gathered,
            where it came from and when.
          </p>
        </Step>
      </HowTo>

      <h2 id="not-yours">When the wrong phone number or address is on a listing you do not own</h2>
      <p>
        Duplicates, old locations and other businesses&rsquo; listings can carry your details, or carry wrong ones
        that get attached to you. In Google Maps, open that listing and select <em>Suggest an edit</em>. Google&rsquo;s{' '}
        <Official k="mapsEditPlace">Edit place information</Official> page covers name, category, address, hours,
        phone and website, and warns that edits trying to significantly change a business may be rejected.
      </p>
      <p>
        If a different business now occupies an old address, Google&rsquo;s advice is to mark the old business
        permanently closed and add the new one as a missing place, rather than renaming the old listing. For names,
        numbers or links that look fraudulent, the{' '}
        <Official k="mapsReportBusiness">Report a business on Google Maps</Official> page explains the separate
        reporting route.
      </p>
      <CopyBlock
        label="Suggested edit note to adapt"
        text={EDIT_NOTE}
        note="Keep it factual. One detail per suggestion is easier to review."
      />

      <CaseFile thread="phoneMisattributed" observed="Call this number to reach a different company.">
        An AI Overview kept giving a business&rsquo;s own number to people searching for a company it had once
        worked for, apparently because of an old portfolio page. The practical advice was to add context to that
        page, keep contact details marked up consistently on the site, and report the overview with screenshots.
      </CaseFile>

      <h2 id="bing">Bing or Bing Maps has your location wrong</h2>
      <p>
        Microsoft&rsquo;s page on <Official k="bingConcern">how to report a concern or contact Bing</Official> sends
        business owners to the Bing Places portal to add or correct business information. Bing Places for Business
        now lives at <Official k="bingPlaces">bing.com/forbusiness</Official>: sign in, select or claim your listing,
        and edit the hours, address or phone number.
      </p>
      <p>
        If the problem is the map itself, such as a pin in the wrong place, Microsoft says to use the{' '}
        <Official k="bingFeedback">Feedback link at the bottom of most Bing Maps pages</Official>. Microsoft notes that
        all feedback is reviewed but you may not get a personal reply, and it publishes no timeline. Copilot answers
        appear on top of Bing results, so correcting what Bing shows is also the first step for Copilot.
      </p>

      <h2 id="apple">Apple Maps has your business hours wrong</h2>
      <p>
        Apple Maps place cards are managed in <Official k="appleBusiness">Apple Business</Official>, the service
        formerly called Apple Business Connect. Sign in, verify your organization and location, and update hours and
        status there.
      </p>
      <p>
        Customers can also report problems from your place card. According to Apple&rsquo;s page on{' '}
        <Official k="appleLocationAccuracy">maintaining location information accuracy</Official>, Apple reviews those
        reports and may edit your location name, status or hours, then emails your organization. Review the change in
        Apple Business under <em>Brands</em>, then <em>Locations</em>, and accept it with <em>Looks Good</em> if it is
        right, or correct the location if it is not.
      </p>

      <h2 id="website">Make your website say the same thing</h2>
      <p>
        AI engines that browse the web, including ChatGPT and Perplexity, often cite a business&rsquo;s own site. Put
        your name, address, phone number and hours on one clear page, in plain text rather than an image, and keep
        them identical to your listings. The <a href="/tools/business-facts-page">business facts page generator</a>{' '}
        writes that section with matching schema markup. After you publish it, ask Google to recrawl the page with the{' '}
        <Official k="urlInspection">URL Inspection tool</Official>.
      </p>
      <p>
        Then update the social profiles and directories you control, and remove old phone numbers from footers, PDFs
        and contact pages. A single stale page can keep an old number in circulation.
      </p>

      <h2 id="ai">Then check the AI answers</h2>
      <p>
        Once the listings agree, ask each engine the questions a customer would: your opening hours, your address,
        how to call you. If an answer is still wrong, report it with the correct detail and a link to your updated
        listing. The <a href="/tools/report-pack">AI error report generator</a> writes a short report for each engine,
        and the <a href="/report">report guides</a> show where each button is. No engine publishes how long an answer
        takes to update, so check weekly and keep notes.
      </p>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Keywords in your business name.</strong> Google asks for your name exactly as it appears on your real
          world signage and stationery.
        </li>
        <li>
          <strong>A second profile for the same location.</strong> Duplicates split your details and create exactly
          the confusion you are trying to fix.
        </li>
        <li>
          <strong>Many staff suggesting the same edit.</strong> Identical suggestions add no new evidence.
        </li>
        <li>
          <strong>Paying for guaranteed updates.</strong> No one outside Google, Microsoft or Apple can guarantee
          their review outcome.
        </li>
      </ul>
    </GuideArticle>
  );
}
