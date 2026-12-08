// Registry of the searcher facing guides, report guides and tools.
// Every page title, description and path lives here so the hub, the sitemap,
// llms.txt and cross links stay in step.

export const LAST_CHECKED = 'December 2026';
export const LAST_CHECKED_ISO = '2026-12-08';
export const PUBLISHED_ISO = '2026-12-08';

export type Section = 'fix' | 'report' | 'tools' | 'examples' | 'guides';

export interface PageMeta {
  path: string;
  section: Section;
  /** Full title tag, used as an absolute title. */
  title: string;
  /** Visible H1. */
  h1: string;
  description: string;
  /** Short label for lists and breadcrumbs. */
  short: string;
  /** One sentence for index cards. */
  blurb: string;
}

export const SECTION_INDEX: Record<Section, { path: string; label: string }> = {
  fix: { path: '/fix', label: 'Fix it' },
  report: { path: '/report', label: 'Report guides' },
  tools: { path: '/tools', label: 'Tools' },
  examples: { path: '/examples', label: 'Examples' },
  guides: { path: '/fix', label: 'Guides' },
};

export const HUB_PAGES: PageMeta[] = [
  {
    path: '/fix',
    section: 'fix',
    title: 'AI Saying Something Wrong About Your Business? What Actually Works',
    h1: 'Find the fix for what AI got wrong about your business.',
    description:
      'Pick what is wrong and where you saw it, and get the steps that actually help: fix the source the AI reads, report the answer, and check again. Free, independent, sourced.',
    short: 'Fix it',
    blurb: 'Pick what is wrong and where you saw it, and get the matching steps.',
  },
  {
    path: '/report',
    section: 'report',
    title: 'How to Report Wrong AI Answers About Your Business: Every Engine',
    h1: 'Where the report button is, engine by engine.',
    description:
      'Step by step guides to reporting wrong information about your business in Google AI Overviews, Google Business Profile, ChatGPT, Gemini, Copilot, Bing and Perplexity, with what happens after.',
    short: 'Report guides',
    blurb: 'Exact report steps for each AI engine, and what happens after.',
  },
  {
    path: '/tools',
    section: 'tools',
    title: 'Free Tools to Fix Wrong Business Information in AI Answers',
    h1: 'Two free tools for the paperwork of a correction.',
    description:
      'Free tools that run in your browser: write a short, neutral report for each AI engine, and generate a business facts section with schema markup for your website.',
    short: 'Tools',
    blurb: 'Free, private, in your browser.',
  },
];

export const FIX_PAGES: PageMeta[] = [
  {
    path: '/fix/ai-overview-wrong-information',
    section: 'fix',
    title: 'Google AI Overview Has Wrong Information About Your Business: How to Fix It',
    h1: 'Google AI Overview has wrong information about your business. Here is how to fix it.',
    description:
      'When a Google AI Overview is wrong about your business, you cannot edit it. Here is what works: find the source it cites, fix that source, send precise feedback, and check again.',
    short: 'AI Overview is wrong',
    blurb: 'You cannot edit an AI Overview. You can fix what it reads and report it.',
  },
  {
    path: '/fix/how-to-remove-ai-overview',
    section: 'fix',
    title: 'How to Remove AI Overviews: Hide Them in Your Searches, or Deal With Wrong Info About Your Business',
    h1: 'How to remove AI Overviews, and what to do when one is wrong about your business.',
    description:
      'There is no official switch to turn off Google AI Overviews. Here is how to see web results only, what the Labs toggle does not do, and what a business can do about a wrong AI Overview.',
    short: 'Remove AI Overviews',
    blurb: 'No off switch exists. The Web filter hides them in your own searches.',
  },
  {
    path: '/fix/wrong-business-hours-address-phone',
    section: 'fix',
    title: 'Google, Bing or Apple Maps Has Your Hours, Address or Phone Wrong',
    h1: 'Google, Bing or Apple Maps has your hours, address or phone number wrong.',
    description:
      'How to correct wrong business hours, address or phone number on Google Business Profile, Bing Places and Apple Business, in the order that also fixes AI answers.',
    short: 'Hours, address or phone wrong',
    blurb: 'Fix the listings first. AI answers copy them.',
  },
  {
    path: '/fix/ai-confuses-business-with-another',
    section: 'fix',
    title: 'AI Is Confusing Your Business With Another Company',
    h1: 'AI is confusing your business with another company.',
    description:
      'When Google AI Overviews, Gemini or ChatGPT mix your business up with a similar name, here is how to separate the two: your profile, the other listing, your website and a clear not affiliated statement.',
    short: 'Confused with another company',
    blurb: 'The most common AI error. Separate the two entities everywhere they overlap.',
  },
  {
    path: '/fix/ai-says-business-closed',
    section: 'fix',
    title: 'AI Says Your Business Is Closed When It Is Open',
    h1: 'AI says your business is closed when it is open.',
    description:
      'If an AI Overview, Gemini or ChatGPT says your business is permanently closed, check your Business Profile status and old listings first, then report the answer with evidence.',
    short: 'Shown as closed',
    blurb: 'Usually a stale listing or a closed business with a similar name.',
  },
  {
    path: '/fix/ai-wrong-services-or-description',
    section: 'fix',
    title: 'Google AI Description or Services List Is Wrong',
    h1: 'Google’s AI description or services list for your business is wrong.',
    description:
      'How to replace a wrong AI generated Business Profile description, correct a services list that includes things you do not offer, and report summaries on Google Maps.',
    short: 'Description or services wrong',
    blurb: 'Write your own description and services, then report what remains.',
  },
  {
    path: '/fix/ai-review-summary-wrong',
    section: 'fix',
    title: 'AI Review Summary Is Wrong or Uses Another Company’s Reviews',
    h1: 'The AI review summary is wrong, or it uses another company’s reviews.',
    description:
      'When an AI summary calls your reviews negative, or pulls in reviews that belong to a competitor, here is what you can report with evidence and what you cannot dispute.',
    short: 'Review summary wrong',
    blurb: 'Report misattributed reviews with evidence. Genuine reviews stay.',
  },
  {
    path: '/fix/edit-google-knowledge-panel',
    section: 'fix',
    title: 'How to Edit or Claim a Google Knowledge Panel for Your Business',
    h1: 'How to edit or claim a Google knowledge panel for your business.',
    description:
      'Knowledge panels are not Business Profiles. Here is how to claim one, suggest edits as a verified representative, what Google will and will not change, and what to do if yours is mixed up with another.',
    short: 'Knowledge panel edits',
    blurb: 'Claim it, then suggest edits with public evidence.',
  },
  {
    path: '/fix/ai-defamation',
    section: 'fix',
    title: 'False AI Claims About Your Company: Possible Defamation and What You Can Do',
    h1: 'AI said something false and damaging about your company.',
    description:
      'When an AI answer makes a false, damaging claim about a company: preserve evidence, use each company’s legal reporting route, fix the source and speak to a lawyer about possible defamation. Informational, not legal advice.',
    short: 'False and damaging claims',
    blurb: 'Preserve evidence, use the legal report routes, talk to a lawyer.',
  },
];

export const REPORT_PAGES: PageMeta[] = [
  {
    path: '/report/google-ai-overview',
    section: 'report',
    title: 'How to Report a Wrong Google AI Overview',
    h1: 'How to report a wrong Google AI Overview.',
    description:
      'Where the feedback button is on a Google AI Overview, what to write, when to use Google’s legal form instead, what happens after you report, and what to fix at the source.',
    short: 'Google AI Overviews',
    blurb: 'Thumbs down, Report a problem, or the legal troubleshooter for unlawful content.',
  },
  {
    path: '/report/google-business-profile-ai-description',
    section: 'report',
    title: 'How to Report or Edit a Wrong Google Business Profile AI Description',
    h1: 'How to report or replace a wrong AI description on your Google Business Profile.',
    description:
      'Edit your Business Profile description, give feedback on AI suggested descriptions, and report wrong summaries on Google Maps. Steps checked against Google’s help pages.',
    short: 'Google Business Profile',
    blurb: 'Edit profile, write your own description, report summaries in Maps.',
  },
  {
    path: '/report/chatgpt',
    section: 'report',
    title: 'How to Report Wrong Information in ChatGPT',
    h1: 'How to report wrong information about your business in ChatGPT.',
    description:
      'How to flag a wrong ChatGPT answer about your business, when OpenAI’s Report Content form applies, why the privacy portal is for individuals, and what to fix in the sources ChatGPT cites.',
    short: 'ChatGPT',
    blurb: 'Thumbs down on the answer, the Report Content form for policy or legal issues.',
  },
  {
    path: '/report/gemini',
    section: 'report',
    title: 'How to Report Wrong Information in Google Gemini',
    h1: 'How to report wrong information about your business in Gemini.',
    description:
      'How to give feedback on a wrong Gemini answer, send feedback from Settings, report a legal issue, and fix the Google data Gemini draws on for your business.',
    short: 'Gemini',
    blurb: 'Bad response, Send feedback in Settings, or Report legal issue.',
  },
  {
    path: '/report/copilot-bing',
    section: 'report',
    title: 'How to Report Wrong Information in Microsoft Copilot and Bing',
    h1: 'How to report wrong information about your business in Copilot and Bing.',
    description:
      'Send feedback on a wrong Copilot answer, use the Bing Feedback link, update Bing Places, and ask Bing to drop an outdated copy of a changed page with the Content Removal Tool.',
    short: 'Copilot and Bing',
    blurb: 'Response feedback, Bing Feedback, Bing Places and the Content Removal Tool.',
  },
  {
    path: '/report/perplexity',
    section: 'report',
    title: 'How to Report an Incorrect Perplexity Answer',
    h1: 'How to report an incorrect Perplexity answer about your business.',
    description:
      'Use the flag icon under a Perplexity answer or open a support ticket, include the query link and the correct fact, and fix the pages Perplexity cites.',
    short: 'Perplexity',
    blurb: 'Flag icon under the answer, or a support ticket from your account settings.',
  },
];

export const TOOL_PAGES: PageMeta[] = [
  {
    path: '/tools/report-pack',
    section: 'tools',
    title: 'AI Error Report Generator for Google, ChatGPT, Gemini, Copilot and Perplexity',
    h1: 'AI error report generator.',
    description:
      'Enter what the AI said and what is true. Get short, neutral report text for each engine’s feedback form, a screenshot checklist and a dated evidence log. Runs in your browser.',
    short: 'AI error report generator',
    blurb: 'Short, neutral report text for each engine, plus a dated evidence log.',
  },
  {
    path: '/tools/business-facts-page',
    section: 'tools',
    title: 'Business Facts Page Generator: Schema Markup and a Plain Facts Section',
    h1: 'Business facts page generator.',
    description:
      'Generate a paste in block for your website: a plain Facts about your business section plus Organization or LocalBusiness JSON-LD, with an optional not affiliated statement. Works on Wix, Squarespace, WordPress and Shopify.',
    short: 'Business facts page generator',
    blurb: 'A plain facts section and schema markup to paste into your site.',
  },
];

export const OTHER_PAGES: PageMeta[] = [
  {
    path: '/examples',
    section: 'examples',
    title: 'Real Examples of AI Getting Business Facts Wrong',
    h1: 'Real examples of AI getting business facts wrong.',
    description:
      'Public cases from Google’s own help communities: businesses shown as closed, mixed up with a competitor, given the wrong phone number or someone else’s reviews, and what was suggested.',
    short: 'Examples',
    blurb: 'Sourced public cases, paraphrased and linked.',
  },
  {
    path: '/guides/ai-reputation-management',
    section: 'guides',
    title: 'AI Reputation Management: What a Business Can Actually Do About AI Answers',
    h1: 'AI reputation management: what a business can actually do about AI answers.',
    description:
      'An honest guide to managing what AI answers say about your business: the controls that exist, the ones that do not, and a routine you can run without an agency.',
    short: 'AI reputation management',
    blurb: 'The controls that exist, the ones that do not, and a monthly routine.',
  },
];

export const ALL_GUIDE_PAGES: PageMeta[] = [...HUB_PAGES, ...FIX_PAGES, ...REPORT_PAGES, ...TOOL_PAGES, ...OTHER_PAGES];

export function pageMeta(path: string): PageMeta {
  const m = ALL_GUIDE_PAGES.find((p) => p.path === path);
  if (!m) throw new Error(`No page meta for ${path}`);
  return m;
}

// Official help pages, each fetched and read on LAST_CHECKED. Only live pages
// are listed. Labels describe the page; they do not imply any affiliation.
export const OFFICIAL = {
  aioHelp: {
    label: 'Google Search Help: AI Overviews in Google Search (includes how to give feedback)',
    url: 'https://support.google.com/websearch/answer/14901683',
  },
  googleLegal: {
    label: 'Google Legal Help: Report content on Google (legal troubleshooter)',
    url: 'https://support.google.com/legal/troubleshooter/1114905',
  },
  refreshOutdated: {
    label: 'Search Console Help: Refresh Outdated Content tool',
    url: 'https://support.google.com/webmasters/answer/7041154',
  },
  urlInspection: {
    label: 'Search Console Help: URL Inspection tool (request indexing of your own page)',
    url: 'https://support.google.com/webmasters/answer/9012289',
  },
  aiFeaturesDocs: {
    label: 'Google Search Central: Optimizing your website for generative AI features on Google Search',
    url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
  },
  genAiControls: {
    label: 'Google Search Central: Control how your content is used for generative AI at Google',
    url: 'https://developers.google.com/search/docs/fundamentals/gen-ai-controls',
  },
  searchGenAiControl: {
    label: 'Search Console Help: Search generative AI control',
    url: 'https://support.google.com/webmasters/answer/16908024',
  },
  webFilter: {
    label: 'Google Search Help: Refine Google searches (search filters, including Web)',
    url: 'https://support.google.com/websearch/answer/2466433',
  },
  claimReviewDocs: {
    label: 'Google Search Central: Fact Check (ClaimReview) markup, being phased out in Search',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/factcheck',
  },
  localBusinessDocs: {
    label: 'Google Search Central: LocalBusiness structured data',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business',
  },
  organizationDocs: {
    label: 'Google Search Central: Organization structured data',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/organization',
  },
  gbpEdit: {
    label: 'Google Business Profile Help: Edit your Business Profile',
    url: 'https://support.google.com/business/answer/3039617',
  },
  gbpEditsStatus: {
    label: 'Google Business Profile Help: Understand what happens to your Business Profile edits',
    url: 'https://support.google.com/business/answer/3038311',
  },
  gbpDescription: {
    label: 'Google Business Profile Help: Manage your Business Profile description',
    url: 'https://support.google.com/business/answer/13682007',
  },
  gbpSummaries: {
    label: 'Google Business Profile Help: Understand business summaries on Google Maps',
    url: 'https://support.google.com/business/answer/6088158',
  },
  mapsReportBusiness: {
    label: 'Google Maps Help: Report a business on Google Maps',
    url: 'https://support.google.com/maps/answer/16109801',
  },
  mapsEditPlace: {
    label: 'Google Maps Help: Edit place information in Google Maps',
    url: 'https://support.google.com/maps/answer/7084895',
  },
  mapsContentPolicy: {
    label: 'Maps User Generated Content Policy Help: Prohibited and restricted content (incentives, selective solicitation)',
    url: 'https://support.google.com/contributionpolicy/answer/7400114',
  },
  mapsReopenClosed: {
    label: 'Google Maps Help: Mark a place reopened or closed',
    url: 'https://support.google.com/maps/answer/10552932',
  },
  kpAbout: {
    label: 'Knowledge Panel Help: About knowledge panels',
    url: 'https://support.google.com/knowledgepanel/answer/9163198',
  },
  kpVerify: {
    label: 'Knowledge Panel Help: Get verified on Google (claim a knowledge panel)',
    url: 'https://support.google.com/knowledgepanel/answer/7534902',
  },
  kpFeedback: {
    label: 'Knowledge Panel Help: Submit feedback on content about you',
    url: 'https://support.google.com/knowledgepanel/answer/7534842',
  },
  geminiFeedback: {
    label: 'Gemini Apps Help: Send feedback or report a problem with Gemini Apps',
    url: 'https://support.google.com/gemini/answer/13275746',
  },
  chromeSiteSearch: {
    label: 'Google Chrome Help: Set default search engine and site search shortcuts',
    url: 'https://support.google.com/chrome/answer/95426',
  },
  openaiReporting: {
    label: 'OpenAI Help Center: Reporting content in ChatGPT and OpenAI platforms',
    url: 'https://help.openai.com/en/articles/10245791',
  },
  openaiReportForm: {
    label: 'OpenAI: Report Content form',
    url: 'https://openai.com/form/report-content/',
  },
  openaiPrivacyRemoval: {
    label: 'OpenAI Help Center: Right to be forgotten and personal data removal from ChatGPT (individuals)',
    url: 'https://help.openai.com/en/articles/20001057',
  },
  bingConcern: {
    label: 'Microsoft Support: How to report a concern or contact Bing',
    url: 'https://support.microsoft.com/en-us/bing/how-to-report-a-concern-or-contact-bing',
  },
  bingFeedback: {
    label: 'Microsoft Support: Send feedback or report a concern (Bing Maps feedback)',
    url: 'https://support.microsoft.com/en-us/bing/send-feedback-or-report-a-concern',
  },
  bingContentRemoval: {
    label: 'Bing Webmaster Tools Help: Content Removal Tool',
    url: 'https://www.bing.com/webmasters/help/content-removal-cb6c294d',
  },
  copilotTransparency: {
    label: 'Microsoft Support: Transparency note for Microsoft Copilot (feedback tool and Report a Concern)',
    url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/transparency-note',
  },
  bingWebmasterHelp: {
    label: 'Bing Webmaster Tools: Help documentation',
    url: 'https://www.bing.com/webmasters/help',
  },
  bingPlaces: {
    label: 'Bing Places for Business',
    url: 'https://www.bing.com/forbusiness',
  },
  indexNow: {
    label: 'IndexNow.org: documentation (site owners submit their own URLs)',
    url: 'https://www.indexnow.org/documentation',
  },
  appleBusiness: {
    label: 'Apple Business (formerly Apple Business Connect)',
    url: 'https://business.apple.com/',
  },
  appleLocationAccuracy: {
    label: 'Apple Support: Maintain location information accuracy with Apple Business',
    url: 'https://support.apple.com/guide/business/maintain-location-information-accuracy-abcb91c1d565/web',
  },
  perplexityReport: {
    label: 'Perplexity Help Center: How can I report incorrect or inaccurate answers?',
    url: 'https://www.perplexity.ai/help-center/en/articles/10354902-how-can-i-report-incorrect-or-inaccurate-answers',
  },
  wikipediaCoi: {
    label: 'Wikipedia: Simple conflict of interest edit request',
    url: 'https://en.wikipedia.org/wiki/Wikipedia:Simple_conflict_of_interest_edit_request',
  },
  schemaSameAs: {
    label: 'schema.org: sameAs',
    url: 'https://schema.org/sameAs',
  },
} as const;

export type OfficialKey = keyof typeof OFFICIAL;

// Public community threads used as real world scenarios. Paraphrased on the
// pages; never quoted at length.
export const THREADS = {
  closed: {
    forum: 'Google Business Profile Community',
    date: 'December 2025',
    title: 'AI Overview is saying my business is permanently closed',
    url: 'https://support.google.com/business/thread/396809768',
  },
  mixedCompany: {
    forum: 'Google Search Community',
    date: 'February 2026',
    title: 'The generated AI information is incorrect and damaging to my business',
    url: 'https://support.google.com/websearch/thread/410581158',
  },
  competitorReviews: {
    forum: 'Google Search Community',
    date: 'September 2025',
    title: 'AI Overview attributing competitor reviews to a business',
    url: 'https://support.google.com/websearch/thread/376828083',
  },
  negativeUnsupported: {
    forum: 'Google Search Community',
    date: 'September 2025',
    title: 'AI Overview generating false, negative information, ignoring factual data',
    url: 'https://support.google.com/websearch/thread/373942137',
  },
  phoneMisattributed: {
    forum: 'Google Search Community',
    date: 'June 2026',
    title: 'How can we remove company details from incorrect AI Overview results?',
    url: 'https://support.google.com/websearch/thread/440608350',
  },
  gbpDescription: {
    forum: 'Google Business Profile Community',
    date: 'January 2025',
    title: 'Generative AI description is incorrect and hurting my business',
    url: 'https://support.google.com/business/thread/316885600',
  },
  gbpServices: {
    forum: 'Google Business Profile Community',
    date: 'May 2026',
    title: 'Google My Business has false AI summary',
    url: 'https://support.google.com/business/thread/437963555',
  },
  geminiMerge: {
    forum: 'Gemini Apps Community',
    date: 'April 2026',
    title: 'Gemini pulling incorrect information about my business',
    url: 'https://support.google.com/gemini/thread/426392330',
  },
  geminiSimilarName: {
    forum: 'Google Business Profile Community',
    date: 'January 2026',
    title: 'Gemini’s description is wrong about us',
    url: 'https://support.google.com/business/thread/401525267',
  },
  noContactPoint: {
    forum: 'Google Search Community',
    date: 'June 2025',
    title: 'How do I contact Google regarding an AI overview of my company showing damaging incorrect info',
    url: 'https://support.google.com/websearch/thread/352256617',
  },
  copilotOffMarket: {
    forum: 'Microsoft Q&A',
    date: 'January 2026',
    title: 'Bing Copilot says a house that is for sale is off market',
    url: 'https://learn.microsoft.com/en-us/answers/questions/5707415/bing-copilot-provides-the-world-the-info-that-my-h',
  },
} as const;

export type ThreadKey = keyof typeof THREADS;
