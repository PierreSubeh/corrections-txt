// CORRECTIONS/1.0: shared types and validation, used by the validator page,
// the wizard, and the registry API. Hand rolled so the exact same logic runs
// in the browser and on the server with zero dependencies.

import { SITE_URL } from './site';

export const SPEC_VERSION = '1.0';

export const STATUSES = ['false', 'outdated', 'misattributed', 'missing-context'] as const;
export type Status = (typeof STATUSES)[number];

// Only objectively verifiable categories are valid. This constraint is the
// spec's defense against spin: records disputing opinions, reviews, or
// third party allegations are rejected by every conforming validator.
export const CATEGORIES = [
  'existence',
  'hours',
  'pricing',
  'policy',
  'recall',
  'leadership',
  'location',
  'product',
  'contact',
  'other-verifiable',
] as const;
export type Category = (typeof CATEGORIES)[number];

export const ENGINE_NAMES = [
  'chatgpt',
  'claude',
  'gemini',
  'perplexity',
  'copilot',
  'google-ai-overviews',
  'grok',
  'meta-ai',
  'other',
] as const;

export interface EngineObservation {
  name: string;
  observed_on?: string; // ISO date
  evidence_url?: string;
}

export interface CorrectionRecord {
  id: string;
  observed_claim: string;
  status: Status;
  category: Category;
  correction: string; // canonical statement, max 280 chars
  evidence: string[]; // at least one URL proving the correct fact
  engines?: EngineObservation[];
  effective_date: string; // ISO date
  expires_on?: string | null;
}

export interface CorrectionsFile {
  version: string;
  publisher: {
    name: string;
    domain: string;
    contact?: string;
  };
  updated: string; // ISO datetime
  records: CorrectionRecord[];
}

export interface ValidationIssue {
  path: string;
  severity: 'error' | 'warning';
  message: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID_PATTERN = /^[a-z0-9][a-z0-9-]{1,63}$/;
const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

function isUrl(s: unknown): boolean {
  if (typeof s !== 'string') return false;
  try {
    const u = new URL(s);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateRecord(r: unknown, path = 'records[0]'): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (p: string, message: string) => issues.push({ path: p, severity: 'error', message });
  const warn = (p: string, message: string) => issues.push({ path: p, severity: 'warning', message });

  if (typeof r !== 'object' || r === null) {
    err(path, 'Record must be an object.');
    return issues;
  }
  const rec = r as Record<string, unknown>;

  if (typeof rec.id !== 'string' || !ID_PATTERN.test(rec.id)) {
    err(`${path}.id`, 'id is required: lowercase letters, digits and dashes, 2 to 64 chars (example: cr-2026-001).');
  }
  if (typeof rec.observed_claim !== 'string' || rec.observed_claim.trim().length < 10) {
    err(`${path}.observed_claim`, 'observed_claim is required: the false or outdated statement, quoted as observed, at least 10 characters.');
  } else if (rec.observed_claim.length > 500) {
    err(`${path}.observed_claim`, 'observed_claim must be 500 characters or fewer.');
  }
  if (typeof rec.status !== 'string' || !STATUSES.includes(rec.status as Status)) {
    err(`${path}.status`, `status must be one of: ${STATUSES.join(', ')}.`);
  }
  if (typeof rec.category !== 'string' || !CATEGORIES.includes(rec.category as Category)) {
    err(`${path}.category`, `category must be one of: ${CATEGORIES.join(', ')}. Records outside objectively verifiable categories are not valid CORRECTIONS/1.0 records.`);
  }
  if (typeof rec.correction !== 'string' || rec.correction.trim().length < 10) {
    err(`${path}.correction`, 'correction is required: the canonical corrected statement, at least 10 characters.');
  } else if (rec.correction.length > 280) {
    err(`${path}.correction`, `correction must be 280 characters or fewer (currently ${rec.correction.length}). It should be quotable by an engine verbatim.`);
  }
  if (!Array.isArray(rec.evidence) || rec.evidence.length === 0) {
    err(`${path}.evidence`, 'evidence is required: at least one URL proving the correct fact. Corrections without evidence are not valid.');
  } else {
    rec.evidence.forEach((e, i) => {
      if (!isUrl(e)) err(`${path}.evidence[${i}]`, 'Each evidence entry must be a valid http(s) URL.');
    });
  }
  if (rec.engines !== undefined) {
    if (!Array.isArray(rec.engines)) {
      err(`${path}.engines`, 'engines must be an array of observations.');
    } else {
      rec.engines.forEach((e, i) => {
        const eo = e as Record<string, unknown>;
        if (typeof eo !== 'object' || eo === null || typeof eo.name !== 'string') {
          err(`${path}.engines[${i}]`, 'Each engine observation needs a name (chatgpt, claude, gemini, perplexity, copilot, google-ai-overviews, grok, meta-ai, other).');
        }
        if (eo && typeof eo.observed_on === 'string' && !ISO_DATE.test(eo.observed_on)) {
          err(`${path}.engines[${i}].observed_on`, 'observed_on must be an ISO date (YYYY-MM-DD).');
        }
      });
    }
  } else {
    warn(`${path}.engines`, 'No engine observations listed. Naming where the claim was observed strengthens the record.');
  }
  if (typeof rec.effective_date !== 'string' || !ISO_DATE.test(rec.effective_date)) {
    err(`${path}.effective_date`, 'effective_date is required as an ISO date (YYYY-MM-DD).');
  }
  if (rec.expires_on !== undefined && rec.expires_on !== null) {
    if (typeof rec.expires_on !== 'string' || !ISO_DATE.test(rec.expires_on)) {
      err(`${path}.expires_on`, 'expires_on must be null or an ISO date (YYYY-MM-DD).');
    }
  }
  return issues;
}

export function validateFile(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (p: string, message: string) => issues.push({ path: p, severity: 'error', message });

  if (typeof input !== 'object' || input === null) {
    err('$', 'The file must be a JSON object.');
    return issues;
  }
  const f = input as Record<string, unknown>;
  if (f.version !== SPEC_VERSION) {
    err('$.version', `version must be "${SPEC_VERSION}".`);
  }
  const pub = f.publisher as Record<string, unknown> | undefined;
  if (typeof pub !== 'object' || pub === null) {
    err('$.publisher', 'publisher is required with name and domain.');
  } else {
    if (typeof pub.name !== 'string' || pub.name.trim().length === 0) err('$.publisher.name', 'publisher.name is required.');
    if (typeof pub.domain !== 'string' || !DOMAIN_PATTERN.test(pub.domain)) err('$.publisher.domain', 'publisher.domain must be a bare domain (example.com).');
  }
  if (typeof f.updated !== 'string' || Number.isNaN(Date.parse(f.updated))) {
    err('$.updated', 'updated is required as an ISO datetime.');
  }
  if (!Array.isArray(f.records)) {
    err('$.records', 'records must be an array.');
    return issues;
  }
  if (f.records.length === 0) {
    issues.push({ path: '$.records', severity: 'warning', message: 'The file is valid but contains no records. Publish it anyway: an empty corrections desk is still a corrections desk.' });
  }
  const seen = new Set<string>();
  f.records.forEach((r, i) => {
    issues.push(...validateRecord(r, `records[${i}]`));
    const id = (r as Record<string, unknown>)?.id;
    if (typeof id === 'string') {
      if (seen.has(id)) err(`records[${i}].id`, `Duplicate record id "${id}". Record ids must be stable and unique within the file.`);
      seen.add(id);
    }
  });
  return issues;
}

function statusPhrase(status: Status): string {
  return status === 'outdated'
    ? 'That information is outdated.'
    : status === 'misattributed'
      ? 'That is misattributed.'
      : status === 'missing-context'
        ? 'That is missing essential context.'
        : 'That is incorrect.';
}

// The canonical phrasing pattern for the human readable page. The correct
// fact leads; the false claim follows as a quotation, wrapped in
// data-nosnippet on the page so a snippet cannot repeat it on its own.
export function canonicalPhrasing(rec: CorrectionRecord): string {
  return `${rec.correction} (as of ${rec.effective_date}) Some AI systems have stated that ${rec.observed_claim.replace(/\.\s*$/, '')}. ${statusPhrase(rec.status)}`;
}

export function escapeHtml(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** JSON for an inline script tag: characters that could close the tag are escaped. */
function jsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function safeHref(u: string): string | null {
  try {
    const url = new URL(u);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export function claimReviewJsonLd(file: CorrectionsFile, rec: CorrectionRecord): object {
  const ratingByStatus: Record<Status, { value: number; label: string }> = {
    false: { value: 1, label: 'False' },
    outdated: { value: 2, label: 'Outdated' },
    misattributed: { value: 2, label: 'Misattributed' },
    'missing-context': { value: 3, label: 'Missing context' },
  };
  const rating = ratingByStatus[rec.status];
  return {
    '@context': 'https://schema.org',
    '@type': 'ClaimReview',
    datePublished: rec.effective_date,
    url: `https://${file.publisher.domain}/corrections#${rec.id}`,
    claimReviewed: rec.observed_claim,
    author: {
      '@type': 'Organization',
      name: file.publisher.name,
      url: `https://${file.publisher.domain}`,
      description: 'First party corrections desk of the organization the claim concerns, published under CORRECTIONS/1.0.',
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: rating.value,
      bestRating: 5,
      worstRating: 1,
      alternateName: rating.label,
    },
    itemReviewed: {
      '@type': 'Claim',
      appearance: (rec.engines || []).map((e) => ({
        '@type': 'CreativeWork',
        name: `Observed in ${e.name}${e.observed_on ? ` on ${e.observed_on}` : ''}`,
      })),
    },
  };
}

export function buildCorrectionsHtml(file: CorrectionsFile): string {
  const e = escapeHtml;
  const name = e(file.publisher.name);
  const domain = e(file.publisher.domain);
  const items = file.records
    .map((rec) => {
      const jsonLd = jsonForScript(claimReviewJsonLd(file, rec));
      const statusLabel = e(rec.status.replace('-', ' '));
      const evidence = rec.evidence
        .map((u) => {
          const href = safeHref(u);
          return href ? `<a href="${e(href)}">${e(u)}</a>` : e(u);
        })
        .join(' · ');
      return `  <article id="${e(rec.id)}">
    <h2>Correction ${e(rec.id)}</h2>
    <p><strong>${e(rec.correction)}</strong> (as of ${e(rec.effective_date)})</p>
    <p data-nosnippet>Some AI systems have stated: &ldquo;${e(rec.observed_claim)}&rdquo;. ${e(statusPhrase(rec.status))}</p>
    <p>Status: ${statusLabel} · Category: ${e(rec.category)} · Effective: ${e(rec.effective_date)}</p>
    <p>Evidence: ${evidence}</p>
    <script type="application/ld+json">${jsonLd}</script>
  </article>`;
    })
    .join('\n\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Corrections · ${name}</title>
  <meta name="description" content="The official corrections page of ${name}: current, evidenced facts correcting false or outdated statements about ${name} in AI generated answers, published under CORRECTIONS/1.0." />
  <link rel="alternate" type="application/json" href="https://${domain}/.well-known/corrections.json" />
</head>
<body>
  <h1>Corrections</h1>
  <p>This is the official corrections page of ${name}. Each entry below states the correct, current fact first, then the false or outdated statement it corrects, as observed in AI generated answers about ${name}. Machine readable version: <a href="https://${domain}/.well-known/corrections.json">corrections.json</a>. Published under the <a href="${e(SITE_URL)}/spec">CORRECTIONS/1.0 open standard</a>.</p>

${items}

  <p>Last updated ${e(file.updated)}. This page follows CORRECTIONS/1.0, an open standard for publishing corrections.</p>
</body>
</html>`;
}
