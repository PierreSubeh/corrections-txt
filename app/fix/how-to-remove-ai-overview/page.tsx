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

const PATH = '/fix/how-to-remove-ai-overview';
export const metadata = guideMetadata(PATH);

const SNIPPET_CODE = `<!-- Keep this whole page out of snippets, which Google says also keeps it
     from being used as a direct input for AI Overviews and AI Mode -->
<meta name="robots" content="nosnippet">

<!-- Or keep one passage out of previews, including AI features -->
<p><span data-nosnippet>This sentence will not be shown as a preview.</span></p>`;

const FAQS: Faq[] = [
  {
    q: 'Is there a setting to turn off Google AI Overviews permanently?',
    a: 'Not as of December 2026. Google’s help page says AI Overviews are a core Search feature and features cannot be turned off. The supported way to see results without them is the Web filter, which you select after each search.',
  },
  {
    q: 'Does turning off AI in Search in Google Labs remove AI Overviews?',
    a: 'No. The Labs toggle controls whether you take part in experimental AI features. AI Overviews are a standard feature, so they can still appear with the toggle off.',
  },
  {
    q: 'How do I remove an AI Overview that is wrong about my company?',
    a: 'You cannot remove it, and nobody can sell you removal. You can send feedback from the overview with the correct fact and evidence, correct the pages it cites, and use Google’s legal troubleshooter if you believe the content is unlawful. Our guide to a wrong AI Overview walks through the order.',
  },
  {
    q: 'Can I stop Google from using my website in AI Overviews?',
    a: 'Yes, for your own site. Search Console has a Search generative AI control, which Google says was rolled out to all websites worldwide as of August 31, 2026. Excluding your site keeps its links and content out of AI Overviews, AI Mode and generative AI features in Discover, and Google says it is not used as a ranking signal elsewhere in Search. Page level controls such as nosnippet and max-snippet also work. None of these stop Google from using other sites that mention you.',
  },
  {
    q: 'Are browser extensions that hide AI Overviews safe?',
    a: 'They are third party tools, not made by Google, and some are safer than others. Any extension that changes Google results needs permission to read and change those pages, and some ask for access to every site you visit. Check who publishes it, what it can access and when it was last updated before installing one. We do not recommend any specific extension.',
  },
];

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      lede={
        <>
          Most people who search for this want AI Overviews out of their own results. Google has no switch that turns
          them off, but it does offer a way to see plain web links. If you run a business and an AI Overview is wrong
          about you, that is a different problem, and it is covered further down.
        </>
      }
      faqs={FAQS}
      related={[
        '/fix/ai-overview-wrong-information',
        '/report/google-ai-overview',
        '/fix/ai-defamation',
        '/tools/report-pack',
      ]}
      sources={['aioHelp', 'webFilter', 'chromeSiteSearch', 'searchGenAiControl', 'genAiControls', 'googleLegal', 'refreshOutdated']}
    >
      <Callout label="The short answer">
        <ul>
          <li>There is no official way to turn AI Overviews off. Google calls them a core Search feature.</li>
          <li>
            After you search, select the <em>Web</em> filter to see only text links, without AI Overviews.
          </li>
          <li>Turning off &ldquo;AI in Search&rdquo; in Google Labs does not remove AI Overviews.</li>
          <li>
            A business cannot remove an AI Overview about itself. It can report it and fix the sources it reads.
          </li>
        </ul>
      </Callout>

      <h2 id="can-you">Can you turn off AI Overviews? What Google says</h2>
      <p>
        Google&rsquo;s help page on <Official k="aioHelp">AI Overviews in Google Search</Official> answers this
        directly: AI Overviews are a core Google Search feature, in the same way knowledge panels are, and features
        cannot be turned off. The same page points to the one supported alternative, the Web filter, which shows only
        text based links without features like AI Overviews. Google also lists it among its{' '}
        <Official k="webFilter">search filters</Official>.
      </p>
      <p>
        That page also covers the &ldquo;AI in Search&rdquo; setting in Google Labs. Labs is where Google tests new
        experiments, and switching that setting off takes you out of those experiments. It is not a switch for AI
        Overviews, which appear for everyone in supported countries and languages.
      </p>

      <h2 id="hide">How to hide AI Overviews in your own searches</h2>
      <HowTo>
        <Step n={1} title="Use the Web filter after you search">
          <p>
            Search as usual. In the row of filters under the search box (All, Images, News and so on), select{' '}
            <em>Web</em>. The filters change order from search to search, so if you do not see it in the row, look
            under <em>More</em>. The page reloads with text links only, without the AI Overview.
          </p>
          <p>You need to do this for each new search, because Google does not remember it as a setting.</p>
        </Step>
        <Step n={2} title="Make web results your browser default (optional)">
          <p>
            Chrome lets you add a custom search shortcut and make it your default. Google documents how in{' '}
            <Official k="chromeSiteSearch">Set default search engine and site search shortcuts</Official>: go to
            Settings, then <em>Search engine</em>, then <em>Manage search engines and site search</em>, and add a site
            search with a web address that uses <code className="inline">%s</code> where the query goes.
          </p>
          <p>
            Many people use Google&rsquo;s results address with the parameter the Web filter itself adds,{' '}
            <code className="inline">udm=14</code>:
          </p>
          <CopyBlock
            label="Web results shortcut address"
            text="https://www.google.com/search?q=%s&udm=14"
            note="This parameter is not described in Google's help pages, so it could stop working without notice. If it does, delete the shortcut and use the Web filter by hand."
          />
        </Step>
        <Step n={3} title="Skip the tricks and unknown extensions">
          <p>
            Tricks that circulate online, such as adding certain words to every search, are not documented by Google
            and change without warning. Extensions that hide AI Overviews are made by third parties, not Google. They
            need permission to read and change Google pages at the very least, and some ask for access to every site
            you visit. If you want one, check the
            publisher, the permissions it asks for and when it was last updated. We do not recommend any.
          </p>
        </Step>
      </HowTo>

      <h2 id="business">Remove an AI Overview about your business? What you can do instead</h2>
      <p>
        If the reason you searched is that an AI Overview says something wrong about your business, the honest answer
        is that you cannot remove it, and neither can anyone you pay. What you can do is change what it is built from
        and tell Google precisely what is wrong.
      </p>
      <ul>
        <li>
          <strong>If it is wrong,</strong> follow <a href="/fix/ai-overview-wrong-information">our guide to a wrong
          AI Overview</a>: record it, find the source it cites, correct that source, then report the overview. The{' '}
          <a href="/report/google-ai-overview">Google AI Overview report guide</a> shows where the buttons are.
        </li>
        <li>
          <strong>If an old page about you has since changed,</strong> and you do not own that page, the{' '}
          <Official k="refreshOutdated">Refresh Outdated Content tool</Official> asks Google to update its search
          result. It only works once the live page no longer contains the old information.
        </li>
        <li>
          <strong>If you believe it is unlawful,</strong> such as a false and damaging claim, Google&rsquo;s{' '}
          <Official k="googleLegal">legal troubleshooter</Official> includes a path for AI Overviews. Speak to a lawyer
          first; our page on <a href="/fix/ai-defamation">false and damaging AI claims</a> explains the routes. This is
          not legal advice.
        </li>
        <li>
          <strong>If your listing facts are wrong,</strong> start with{' '}
          <a href="/fix/wrong-business-hours-address-phone">hours, address and phone fixes</a>, because AI answers
          often repeat listing data.
        </li>
      </ul>

      <h2 id="snippets">Keeping your own site out of AI Overviews</h2>
      <p>
        Some site owners want a different problem solved: their own content used less. Google now offers two levels of
        control.
      </p>
      <ul>
        <li>
          <strong>The whole site.</strong> In Search Console, the{' '}
          <Official k="searchGenAiControl">Search generative AI control</Official> (under Settings) lets a property
          owner exclude the site&rsquo;s links and content from AI Overviews, AI Mode and generative AI features in
          Discover. Google says it was rolled out to all websites worldwide as of August 31, 2026, that changes
          generally take a few days, and that the setting is not used as a ranking signal elsewhere in Search.
        </li>
        <li>
          <strong>Single pages or passages.</strong> Google&rsquo;s page on{' '}
          <Official k="genAiControls">controlling generative AI use of your content</Official> says{' '}
          <code className="inline">nosnippet</code> and <code className="inline">max-snippet</code> can stop content
          being used as a direct input for AI Overviews and AI Mode, <code className="inline">data-nosnippet</code>{' '}
          hides a passage from previews, and <code className="inline">noindex</code> removes a page from Search
          entirely.
        </li>
      </ul>
      <CopyBlock
        label="Page controls, for a web developer"
        text={SNIPPET_CODE}
        note="nosnippet also removes the ordinary search snippet, and noindex removes the page from Google Search entirely. Use them only where you mean it."
      />
      <p>
        Two cautions. First, these controls only cover your own site; they do nothing about other sites that mention
        you, so an overview about your business can still appear. Second, hiding your own accurate pages can make a
        wrong answer more likely, because the overview has less correct material to draw on. For most businesses,
        clear and current facts on your site do more good than hiding them.
      </p>

      <h2 id="why">Why AI Overviews cannot simply be removed</h2>
      <p>
        An AI Overview is generated for a search, from whatever pages Google&rsquo;s systems select at that moment, so
        there is no single stored item to delete. Change the search wording, location or device and the overview can
        change too. That is why the durable fixes work on the inputs: the pages and listings the overview reads, plus
        feedback that tells Google the output was wrong. Google publishes no timeline for how quickly an overview
        reflects those changes.
      </p>
    </GuideArticle>
  );
}
