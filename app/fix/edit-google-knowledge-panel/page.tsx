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

const PATH = '/fix/edit-google-knowledge-panel';
export const metadata = guideMetadata(PATH);

const EDIT_TEXT = `What is wrong: The knowledge panel says [Business name] [the wrong fact].
What it should say: [The correct fact, in one sentence.]
Evidence: [public link to your official site or another page that shows the correct fact]
[Optional] Second source: [another public link that confirms it]`;

const FAQS: Faq[] = [
  {
    q: 'How do I do a Google knowledge panel edit for my business?',
    a: 'You cannot type changes into a knowledge panel directly. Claim the panel first, then sign in with the verified account, select Suggest edits at the top of the panel and Edit next to the item that is wrong. Describe the problem and include public links that support the correction. Google reviews it.',
  },
  {
    q: 'Why is there no Claim this knowledge panel link for my business?',
    a: 'Google says not every knowledge panel can be claimed. If your business serves customers at a location or in a service area, the panel you see may be a Business Profile, which you manage from your Business Profile instead. If the panel is a knowledge panel and no claim link appears, you can still use the Feedback link below it.',
  },
  {
    q: 'How long does Google take to review knowledge panel feedback?',
    a: 'For verified users, Google says it reviews feedback within a few days and emails a resolution, and that it can sometimes take longer. Google does not publish a timeline for feedback sent by people who are not verified.',
  },
  {
    q: 'Can I write my own knowledge panel description?',
    a: 'No. Google says descriptions come from other sources, cannot be edited, and that it cannot create a custom one. Ask the source to correct it. If that fails, send feedback with strong evidence; Google may remove the description, and its systems may pick one from another source.',
  },
  {
    q: 'Someone else already claimed our knowledge panel. What now?',
    a: 'Contact knowledge panel support from Google’s help page on getting verified. Google describes an account recovery process in which the current owners are emailed and given 3 business days to respond; if they do not, the panel can be claimed again.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          A knowledge panel is built by Google from sources across the web, so there is no field you can simply
          overwrite. You can claim it, suggest edits as a verified representative, and fix the sources it reads. First,
          make sure it is a knowledge panel at all.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-confuses-business-with-another',
        '/tools/business-facts-page',
        '/report/google-ai-overview',
        '/fix/wrong-business-hours-address-phone',
      ]}
      sources={['kpAbout', 'kpVerify', 'kpFeedback', 'gbpEdit', 'wikipediaCoi']}
    >
      <Callout label="The short answer">
        <ol>
          <li>If you serve customers at a location or in a service area, you probably need your Business Profile, not a knowledge panel.</li>
          <li>Claim the knowledge panel by signing in to one of the official sites or profiles Google lists.</li>
          <li>Use <em>Suggest edits</em>, one item at a time, with public links as evidence.</li>
          <li>For descriptions, ask the source to correct them. Google will not write a custom one.</li>
          <li>If your panel is mixed up with another organization, contact knowledge panel support.</li>
        </ol>
      </Callout>

      <h2 id="which">Knowledge panel or Business Profile?</h2>
      <p>
        The two look alike in search results, but they are managed in different places. Google&rsquo;s own help page
        explains that Business Profiles are for businesses that serve customers at a particular location or within a
        service area. A shop, a restaurant, a clinic or a plumber with a service area usually has a Business Profile.
      </p>
      <p>
        If that is you, edit the profile directly: sign in to the Google Account linked to it, go to your Business
        Profile on Search, select <em>Edit profile</em>, make the change and <em>Save</em>. Google&rsquo;s{' '}
        <Official k="gbpEdit">Business Profile help page</Official> has the details, and our guide to{' '}
        <a href="/fix/wrong-business-hours-address-phone">wrong hours, address or phone numbers</a> covers Bing and
        Apple Maps as well.
      </p>
      <p>
        A knowledge panel is different. Google says panels are generated automatically from sources across the web and
        from data partners, and updated automatically as information changes. Google also considers changes suggested
        by the people and organizations shown in a panel, and general feedback from users.
      </p>

      <h2 id="claim">How to claim a knowledge panel for your business</h2>
      <HowTo>
        <Step n={1} title="Find the panel">
          <p>
            Search Google for your organization&rsquo;s name so the knowledge panel appears.
          </p>
        </Step>
        <Step n={2} title="Select Claim this knowledge panel">
          <p>
            Look at the bottom of the panel for <em>Claim this knowledge panel</em>. It may sit inside the{' '}
            <em>About</em> section. On mobile, open the menu in the panel and choose <em>Claim this knowledge
            panel</em>.
          </p>
        </Step>
        <Step n={3} title="Sign in to an official site or profile">
          <p>
            Google asks you to sign in to one of the official sites or profiles listed for the entity, such as your
            website through Search Console, a YouTube channel or another official profile. If Google cannot identify
            the sites associated with you, it prompts you for more information.
          </p>
        </Step>
      </HowTo>
      <p>
        Not every knowledge panel can be claimed. Once you are verified, you can add other people to help manage it
        as an Owner, Manager or Contributor at google.com/search/contributions/manage. The full steps are on
        Google&rsquo;s <Official k="kpVerify">Get verified on Google</Official> page.
      </p>

      <h2 id="suggest">How to suggest edits as a verified representative</h2>
      <HowTo>
        <Step n={1} title="Sign in with the verified account">
          <p>
            Use the Google Account you verified with, and make sure Web &amp; App Activity is turned on for that
            account.
          </p>
        </Step>
        <Step n={2} title="Open Suggest edits">
          <p>
            Search for your organization. At the top of the knowledge panel, select <em>Suggest edits</em>, then{' '}
            <em>Edit</em> next to the information that is wrong.
          </p>
        </Step>
        <Step n={3} title="Make one suggestion per item">
          <p>
            Describe what is wrong, say what content should be removed if that applies, and include publicly
            accessible links that support your correction. A page on your own official site is a good first link,
            and an independent source that says the same thing adds weight.
          </p>
          <CopyBlock
            label="Suggested edit text to adapt"
            text={EDIT_TEXT}
            note="Replace everything in brackets. Keep it to one item; send a separate suggestion for each fact."
          />
        </Step>
        <Step n={4} title="Watch your email">
          <p>
            Google says it reviews feedback from verified users within a few days and emails you the resolution,
            and that it can sometimes take more time. Panels also update automatically as information on the web
            changes, so correct the other pages that carry the wrong fact as well.
          </p>
        </Step>
      </HowTo>

      <h2 id="will-not">What Google will not change</h2>
      <ul>
        <li>
          <strong>Descriptions cannot be edited.</strong> Google says descriptions come from various sources. Contact
          the source and ask for a correction. If that fails, submit feedback that explains the error with strong
          evidence. Google may remove the description, but it cannot create a custom one, and its systems may add a
          description from another source.
        </li>
        <li>
          <strong>Titles change only with substantial evidence</strong> that the automated choice is not the most
          representative one.
        </li>
        <li>
          <strong>Subtitles are generated automatically.</strong> Google does not accept or create custom subtitles.
        </li>
        <li>
          <strong>Panels are not made or deleted by hand.</strong> Google does not manually create or delete knowledge
          panels.
        </li>
      </ul>

      <h2 id="wikipedia">When the description comes from Wikipedia</h2>
      <p>
        Check which source the description links to. If it is a Wikipedia article, the source to correct is that
        article. Wikipedia treats employees of a company, and anyone paid to edit for it, as having a conflict of
        interest. Rather than editing the article yourself, you post a request on the article&rsquo;s talk page
        with the {'{{edit COI}}'} template. Keep it short and neutral, include supporting sources, and explain why
        the change is needed. See Wikipedia&rsquo;s{' '}
        <Official k="wikipediaCoi">simple conflict of interest edit request</Official> page.
      </p>
      <p>
        That is a request, not an edit. Volunteer editors review it under Wikipedia&rsquo;s usual rules on
        verifiability and neutrality, and being the subject of the article gives you no special say. How quickly a
        knowledge panel reflects a corrected article is not documented.
      </p>

      <h2 id="not-verified">If you are not verified: the Feedback link</h2>
      <p>
        Anyone can send feedback on a knowledge panel without claiming it. Below the panel, select{' '}
        <em>Feedback</em>, then the flag next to the fact that is wrong. Describe the problem and add links that show
        the correct information. Google does not publish a review time for this route, and verified feedback carries
        a clearer process, so claim the panel if you can. The steps are on Google&rsquo;s{' '}
        <Official k="kpFeedback">knowledge panel feedback</Official> page.
      </p>

      <h2 id="mixed">If your panel is mixed up with another organization</h2>
      <p>
        When a panel blends your organization with another one that has the same or a similar name, shows the wrong
        websites, or has already been claimed by someone else, Google says to contact knowledge panel support. The
        contact option is on the <Official k="kpVerify">Get verified on Google</Official> page.
      </p>
      <p>
        For a panel someone else manages, Google describes an account recovery process: the current owners are
        emailed and have 3 business days to respond, and if they do not, the panel can be claimed again.
      </p>
      <p>
        The same mix up can appear in AI answers too. Our guide to{' '}
        <a href="/fix/ai-confuses-business-with-another">AI confusing your business with another company</a> covers
        the other places to separate the two, and a{' '}
        <a href="/tools/business-facts-page">business facts section</a> on your website gives Google one clear page
        to cite as evidence.
      </p>
    </GuideArticle>
  );
}
