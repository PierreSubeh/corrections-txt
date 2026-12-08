// AI error report generator: pure functions, no storage, no network.
// Runs in the browser and in plain Node for tests.

export type EngineKey = 'google-ai-overview' | 'google-maps' | 'gemini' | 'chatgpt' | 'copilot-bing' | 'perplexity';

export interface EngineInfo {
  label: string;
  /** Our own conservative size target. The companies do not publish limits. */
  limit: number;
  where: string;
  guide: string;
  /** Matching CORRECTIONS/1.0 engine name for corrections.json. */
  specName: string;
  subject: string;
}

export const ENGINES: Record<EngineKey, EngineInfo> = {
  'google-ai-overview': {
    label: 'Google AI Overview',
    limit: 500,
    where: 'Thumbs down under the overview, then Report a problem, then the details box.',
    guide: '/report/google-ai-overview',
    specName: 'google-ai-overviews',
    subject: 'The AI Overview',
  },
  'google-maps': {
    label: 'Google Business Profile or Maps summary',
    limit: 500,
    where: 'Suggested description: thumbs down, Report an issue. Maps summary: More, then Report summary.',
    guide: '/report/google-business-profile-ai-description',
    specName: 'other',
    subject: 'The Google summary',
  },
  gemini: {
    label: 'Gemini',
    limit: 500,
    where: 'Bad response under the answer, then add a reason and details if offered.',
    guide: '/report/gemini',
    specName: 'gemini',
    subject: 'This Gemini response',
  },
  chatgpt: {
    label: 'ChatGPT',
    limit: 500,
    where: 'Thumbs down under the message, then Select an issue.',
    guide: '/report/chatgpt',
    specName: 'chatgpt',
    subject: 'This ChatGPT answer',
  },
  'copilot-bing': {
    label: 'Copilot or Bing',
    limit: 500,
    where: 'Feedback on the Copilot response (usually thumbs down), or the Feedback link at the bottom of Bing results.',
    guide: '/report/copilot-bing',
    specName: 'copilot',
    subject: 'This answer',
  },
  perplexity: {
    label: 'Perplexity',
    limit: 900,
    where: 'Flag icon below the answer, or a support ticket with the query link.',
    guide: '/report/perplexity',
    specName: 'perplexity',
    subject: 'This Perplexity answer',
  },
};

export const ENGINE_ORDER: EngineKey[] = ['google-ai-overview', 'google-maps', 'gemini', 'chatgpt', 'copilot-bing', 'perplexity'];

export interface ReportInput {
  businessName: string;
  website: string;
  wrongClaim: string;
  correctFact: string;
  evidence: string[];
  query: string;
  seenOn: string; // YYYY-MM-DD
  engines: EngineKey[];
  category: string;
}

export interface BuiltReport {
  engine: EngineKey;
  text: string;
  length: number;
  limit: number;
  shortened: boolean;
}

export function clean(s: string | undefined | null): string {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

function sentence(s: string): string {
  const c = clean(s);
  if (!c) return '';
  return /[.!?]$/.test(c) ? c : `${c}.`;
}

function unquote(s: string): string {
  return clean(s).replace(/^["“”']+|["“”']+$/g, '').replace(/[.\s]+$/, '');
}

function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  if (max <= 3) return s.slice(0, max);
  return `${s.slice(0, max - 3).trimEnd()}...`;
}

export function isHttpUrl(s: string): boolean {
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function parseEvidence(raw: string): string[] {
  return raw
    .split(/\s+/)
    .map((x) => x.trim())
    .filter((x) => x && isHttpUrl(x));
}

/** Build one engine's report text, shortened to that engine's size target. */
export function buildReport(input: ReportInput, engine: EngineKey): BuiltReport {
  const info = ENGINES[engine];
  const name = clean(input.businessName) || '[Business name]';
  const claim = unquote(input.wrongClaim) || '[the wrong claim]';
  const fact = sentence(input.correctFact) || '[The correct fact.]';
  const query = clean(input.query);
  const evidence = input.evidence.filter(isHttpUrl);
  const date = clean(input.seenOn);

  const compose = (claimText: string, factText: string, evCount: number, withDate: boolean, withQuery: boolean) => {
    const lines: string[] = [];
    const where = withQuery && query ? ` for "${query}"` : '';
    lines.push(`${info.subject}${where} says this about ${name}: "${claimText}".`);
    lines.push(`This is not correct. ${factText}`);
    const ev = evidence.slice(0, evCount);
    if (ev.length === 1) lines.push(`Evidence: ${ev[0]}`);
    else if (ev.length > 1) lines.push(`Evidence: ${ev.join(' ')}`);
    else lines.push('Evidence: [link that proves the correct fact]');
    if (engine === 'perplexity') lines.push('Query link: [paste the link to this answer]');
    if (withDate && date) lines.push(`Seen on ${date}.`);
    return lines.join('\n');
  };

  const limit = info.limit;
  let text = compose(claim, fact, evidence.length, true, true);
  let shortened = false;
  const attempts: [number, boolean, boolean][] = [
    [Math.min(evidence.length, 2), true, true],
    [Math.min(evidence.length, 1), true, true],
    [Math.min(evidence.length, 1), false, true],
    [Math.min(evidence.length, 1), false, false],
  ];
  for (const [ev, withDate, withQuery] of attempts) {
    if (text.length <= limit) break;
    text = compose(claim, fact, ev, withDate, withQuery);
    shortened = true;
  }
  if (text.length > limit) {
    // Shorten the quoted claim first, then the correct fact, never the evidence link.
    const base = compose('', '', Math.min(evidence.length, 1), false, false);
    const room = Math.max(limit - base.length, 40);
    const claimRoom = Math.max(Math.floor(room * 0.4), 20);
    const claimText = clip(claim, claimRoom);
    const factRoom = Math.max(room - claimText.length, 20);
    text = compose(claimText, clip(fact, factRoom), Math.min(evidence.length, 1), false, false);
    shortened = true;
    if (text.length > limit) text = clip(text, limit);
  }
  return { engine, text, length: text.length, limit, shortened };
}

export function buildAllReports(input: ReportInput): BuiltReport[] {
  const engines = input.engines.length ? input.engines : (['google-ai-overview'] as EngineKey[]);
  return ENGINE_ORDER.filter((e) => engines.includes(e)).map((e) => buildReport(input, e));
}

export function screenshotChecklist(engines: EngineKey[]): string[] {
  const list = [
    'The question or search box is visible in the same screenshot as the answer.',
    'The whole answer is captured, including any expanded or Show more sections.',
    'The date and time are visible (your device clock or a note in the file name).',
    'The sources or links shown with the answer are captured or listed.',
    'A second screenshot of a page that proves the correct fact.',
    'Note whether you were signed in, and your device and rough location.',
  ];
  if (engines.includes('google-ai-overview')) list.push('Google: try two or three wordings of the search and record which ones show the error.');
  if (engines.includes('chatgpt') || engines.includes('gemini') || engines.includes('perplexity'))
    list.push('Chat engines: copy the share link to the conversation if the product offers one.');
  if (engines.includes('google-maps')) list.push('Maps: capture the listing name and address so the reviewer can find the right place.');
  if (engines.includes('copilot-bing')) list.push('Bing: capture the full results page, including the Copilot answer and the result it cites.');
  return list;
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return '';
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function evidenceLog(input: ReportInput, today: string): string {
  const name = clean(input.businessName) || '[Business name]';
  const seen = clean(input.seenOn) || today;
  const engines = input.engines.length ? input.engines : (['google-ai-overview'] as EngineKey[]);
  const evidence = input.evidence.filter(isHttpUrl);
  const lines = [
    `AI ERROR EVIDENCE LOG: ${name}`,
    clean(input.website) ? `Website: ${clean(input.website)}` : '',
    `Prepared: ${today}`,
    '',
    `Wrong claim: "${unquote(input.wrongClaim) || '[the wrong claim]'}"`,
    `Correct fact: ${sentence(input.correctFact) || '[The correct fact.]'}`,
    `Evidence: ${evidence.length ? evidence.join(' ') : '[links]'}`,
    `Question or search used: ${clean(input.query) || '[exact wording]'}`,
    '',
    'SIGHTINGS AND REPORTS',
    ...engines.map(
      (e) => `${seen} | ${ENGINES[e].label} | still wrong | reported via: ${ENGINES[e].where.split('.')[0]} | report sent: [date]`
    ),
    '',
    'PLANNED CHECKS (no engine publishes a timeline; these dates are only a routine)',
    ...[7, 14, 21, 28].map((d) => `${addDays(seen, d)} | ask the same question in each engine | result: [still wrong / fixed]`),
  ];
  return lines.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
}

export function wizardLink(input: ReportInput): string {
  const q = new URLSearchParams();
  const name = clean(input.businessName);
  if (name) q.set('org', name);
  try {
    const raw = clean(input.website);
    if (raw) {
      const host = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname.replace(/^www\./, '');
      if (host) q.set('domain', host);
    }
  } catch {
    // leave domain empty
  }
  const claim = unquote(input.wrongClaim);
  if (claim) q.set('claim', claim);
  const fact = clean(input.correctFact);
  if (fact) q.set('correction', fact);
  const ev = input.evidence.filter(isHttpUrl);
  if (ev.length) q.set('evidence', ev.join('\n'));
  const first = input.engines[0];
  if (first) q.set('engine', ENGINES[first].specName);
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean(input.seenOn))) q.set('observed', clean(input.seenOn));
  if (clean(input.category)) q.set('category', clean(input.category));
  // A fragment, not a query string: browsers never send it to the server.
  return `/wizard#${q.toString()}`;
}
