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

const PATH = '/fix/ai-confuses-business-with-another';
export const metadata = guideMetadata(PATH);

const REPORT_TEXT = `For the search "[your search]", the answer mixes up two separate businesses.
[Your business name] of [your town] is a [your trade]. [Other name] of [their town] is a different company with different owners.
The answer gives us their [services / area / phone / reviews]. Our correct [detail] is [correct fact].
Evidence: [link to your Business Profile] and [link to your website facts section]`;

const STATEMENT_TEXT = `[Your legal business name] is a [your trade] based in [your town, region].
We are not affiliated with [Other name] of [their town]. We do not share owners, staff, phone numbers or websites.`;

const FAQS: Faq[] = [
  {
    q: 'Why does AI think my business is the same company as another one?',
    a: 'Usually the names are close and the facts about each business are thin or inconsistent online, so a model reading them cannot tell the two apart and blends their details. Clear, consistent facts everywhere each business is listed are what separate them.',
  },
  {
    q: 'Can I report the other company’s Google Maps listing?',
    a: 'You can suggest an edit on any listing to correct facts, such as your phone number or website appearing on theirs. Do not suggest closing, renaming or removing a real business. Google reviews every suggestion and says edits that try to significantly change a business may be rejected.',
  },
  {
    q: 'Does a not affiliated statement on my website fix the AI answer?',
    a: 'Not on its own. It gives engines and customers one plain sentence that separates the two businesses, and gives your reports something to link to. Pair it with a complete Business Profile, consistent listings and feedback on the wrong answers.',
  },
  {
    q: 'Should I contact the other business?',
    a: 'It can help. Confusion can run both ways, so the other owner may be getting your calls or complaints. A short, polite note proposing that you each publish a not affiliated statement and correct any listing showing the other’s details gives the engines twice the clear signals.',
  },
  {
    q: 'How long until AI stops confusing the two businesses?',
    a: 'There is no published timeline for any AI engine. Google says Business Profile edits usually show within about 10 minutes but can take up to 30 days. How quickly AI answers reflect corrected sources is not documented, and no engine guarantees a change.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          An AI answer that blends your business with a similarly named company is the most common pattern in the
          public complaints we reviewed. You cannot edit the answer. You can make the two businesses easy to tell apart
          everywhere the AI reads, then report the mix up with evidence that names both.
        </>
      }
      faqs={FAQS}
      related={[
        '/report/google-ai-overview',
        '/report/gemini',
        '/tools/business-facts-page',
        '/tools/report-pack',
        '/fix/edit-google-knowledge-panel',
        '/fix/ai-review-summary-wrong',
      ]}
      sources={[
        'gbpEdit',
        'gbpEditsStatus',
        'mapsEditPlace',
        'kpVerify',
        'schemaSameAs',
        'organizationDocs',
        'localBusinessDocs',
        'aiFeaturesDocs',
        'wikipediaCoi',
        'aioHelp',
        'geminiFeedback',
        'perplexityReport',
      ]}
      threads={['mixedCompany', 'geminiMerge', 'geminiSimilarName']}
    >
      <CaseFile thread="mixedCompany" observed="Offers these services, in these areas, at these prices.">
        A pest control business found AI generated information in Google Search describing services it does not
        offer, areas it does not serve and prices it does not charge. All of it belonged to a different company with a
        similar name. The advice in the thread was to send feedback saying the information belongs to another company,
        make sure the owner&rsquo;s own profile is verified, and check directories and other sites for crossed details.
      </CaseFile>

      <Callout label="The short answer">
        <ol>
          <li>Identify the other business: name, town, trade, phone.</li>
          <li>Complete and verify your own Business Profile.</li>
          <li>Suggest a factual edit if their listing carries your details.</li>
          <li>Publish a facts section with a plain not affiliated statement.</li>
          <li>Match your name, address and phone in every directory.</li>
          <li>Report the answer in each engine, naming both. Check weekly.</li>
        </ol>
      </Callout>

      <h2 id="why">Why AI blends two businesses into one</h2>
      <p>
        AI answers are assembled from pages, listings and reviews. When two businesses share most of a name and each
        has only a thin trail of facts online, a model can treat them as one: their phone number lands in your answer,
        your reviews in theirs. The fix is to give every source the same clear signals: who you are, where you are,
        what you do, and which company you are not.
      </p>

      <CaseFile thread="geminiSimilarName" observed="This company is connected to a similarly named firm.">
        A financial business saw a Google and Gemini description linking it to a company with a similar name in a
        similar industry. The two had separate owners, and customers were confused in both directions. The reply noted
        that the Business Profile forum cannot control AI output, and advised keeping profiles and websites accurate
        and correcting the error wherever it appears.
      </CaseFile>

      <h2 id="steps">Separating your business from the other one: step by step</h2>
      <HowTo>
        <Step n={1} title="Confirm which business it is merging you with">
          <p>
            Screenshot the wrong answer with the search or prompt visible, and note the date and engine. List every
            detail that is not yours (a service, a town, a price, a phone number, a review), search those details, and
            write down the exact name, town, trade and phone of the business they belong to. The{' '}
            <a href="/tools/report-pack">AI error report generator</a> keeps a dated log.
          </p>
        </Step>
        <Step n={2} title="Make your own Business Profile complete and verified">
          <p>
            In your <Official k="gbpEdit">Google Business Profile</Official>, select <em>Edit profile</em> and check
            each field. Google asks that your name match your real world signage, so do not add keywords or a town to
            it. Choose the category that best matches what you actually do, set your address or service area, and add
            your website. Some businesses must verify before changes go live.
          </p>
          <p>
            Edits usually show within about 10 minutes and sometimes take up to 30 days, according to Google&rsquo;s
            page on <Official k="gbpEditsStatus">profile edits</Official>. In the Gemini case below, a Product Expert
            also suggested checking Business Profile Manager for duplicate or merged notices.
          </p>
        </Step>
        <Step n={3} title="Check the other business’s listing on Google Maps">
          <p>
            Search for the other business on Google Maps. If its listing shows your phone number, website or address,
            select <em>Suggest an edit</em> and correct that field, as described in{' '}
            <Official k="mapsEditPlace">Google&rsquo;s help page on editing place information</Official>. Keep it
            strictly factual: Google reviews every edit and says edits that try to significantly change a business may
            be rejected.
          </p>
        </Step>
        <Step n={4} title="Publish a facts section and a not affiliated statement">
          <p>
            Add a short section to your About or Contact page with your legal name, town or service area, what you do,
            phone and official profiles. End it with one neutral sentence naming the other company.
          </p>
          <CopyBlock
            label="Website statement to adapt"
            text={STATEMENT_TEXT}
            note="Only state what is true. Keep it on a page that stays live."
          />
          <p>
            The <a href="/tools/business-facts-page">business facts page generator</a> writes this section for you and
            adds Organization or LocalBusiness markup with a <Official k="schemaSameAs">sameAs</Official> list. In plain
            words, sameAs is a line in the code that says &ldquo;these profiles are also us&rdquo;, pointing to your
            Business Profile and social accounts rather than the other company&rsquo;s. Google says no special markup is
            required for <Official k="aiFeaturesDocs">AI features</Official>, so treat it as a clarity aid, not a
            switch.
          </p>
        </Step>
        <Step n={5} title="Make your name, address and phone match everywhere">
          <p>
            Check the directories, review sites and social profiles that list you. Each should show the same name,
            address or service area, phone and website as your Business Profile. A directory listing their number under
            your name, or yours under theirs, is a likely source; ask the site owner to correct it.
          </p>
        </Step>
        <Step n={6} title="Fix knowledge panels and Wikipedia if they mix the two">
          <p>
            If a Google knowledge panel shows facts from both companies, Google&rsquo;s{' '}
            <Official k="kpVerify">knowledge panel help</Official> says to contact them when content is mixed with
            another of the same or similar name; see our <a href="/fix/edit-google-knowledge-panel">knowledge panel
            guide</a>. If a Wikipedia article conflates you, do not edit it yourself: post a{' '}
            <Official k="wikipediaCoi">conflict of interest edit request</Official> on its talk page.
          </p>
        </Step>
        <Step n={7} title="Report the answer in each engine, naming both businesses">
          <p>
            Report from the exact search or chat that shows the error. In a Google{' '}
            <Official k="aioHelp">AI Overview</Official>, select the thumbs down icon, then <em>Report a problem</em>.
            In <Official k="geminiFeedback">Gemini</Official>, select <em>Bad response</em> while signed in. In{' '}
            <Official k="perplexityReport">Perplexity</Official>, use the flag icon under the answer. ChatGPT and
            Copilot take a thumbs down with a short description; see our <a href="/report/chatgpt">ChatGPT</a> and{' '}
            <a href="/report/copilot-bing">Copilot</a> guides.
          </p>
          <CopyBlock
            label="Report text to adapt"
            text={REPORT_TEXT}
            note="Replace everything in brackets. Name both businesses and their towns so the reviewer can tell them apart."
          />
        </Step>
        <Step n={8} title="Check again every week">
          <p>
            Repeat the same searches and prompts weekly and log what you see. If only part of the error remains, find
            the source of that part before reporting again.
          </p>
        </Step>
      </HowTo>

      <CaseFile thread="geminiMerge" observed="These two businesses are the same company.">
        An owner found Gemini combining facts about their business with a similarly named one. Thumbs down feedback,
        and telling Gemini in the chat that the businesses were not affiliated, did not change it. A Platinum Product
        Expert suggested checking Business Profile Manager for duplicate or merged notifications, then searching both
        businesses on Google Maps and suggesting edits on whichever listing was wrong.
      </CaseFile>

      <h2 id="does-not-work">What does not work</h2>
      <ul>
        <li>
          <strong>Correcting the chatbot in conversation.</strong> Telling Gemini or ChatGPT they are separate companies
          does not change the answer other people get.
        </li>
        <li>
          <strong>Hostile edits to the other listing.</strong> Marking a real business as closed or as a duplicate, or
          suggesting a new name for it, is inaccurate, and Google may reject it.
        </li>
        <li>
          <strong>Adding keywords to your business name.</strong> Google asks that the name match your signage, and a
          stuffed name makes the two harder to separate.
        </li>
        <li>
          <strong>Services that promise removal.</strong> No one outside these companies can edit or remove their AI
          answers.
        </li>
      </ul>

      <h2 id="timeline">How long it takes</h2>
      <p>
        No published timeline exists for any AI answer to change. Business Profile edits usually take about 10
        minutes and sometimes up to 30 days, and Maps edits are reviewed before they show. Plan for weeks and confirm
        any improvement with a fresh search. None of these steps guarantees that an engine will separate the two
        businesses, but each removes a reason for the confusion.
      </p>
    </GuideArticle>
  );
}
