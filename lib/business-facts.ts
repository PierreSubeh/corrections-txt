// Business facts page generator: pure functions, no storage, no network.
// Every user supplied value is HTML escaped in markup and JSON escaped in the
// structured data, so pasted output cannot break out of its element.

export const BUSINESS_TYPES = [
  'LocalBusiness',
  'Organization',
  'ProfessionalService',
  'Store',
  'Restaurant',
  'MedicalBusiness',
  'HomeAndConstructionBusiness',
  'LodgingBusiness',
  'AutomotiveBusiness',
  'FinancialService',
  'LegalService',
] as const;

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = (typeof DAYS)[number];

export interface DayHours {
  day: Day;
  closed: boolean;
  opens: string; // HH:MM
  closes: string; // HH:MM
}

export interface FactsInput {
  type: string;
  name: string;
  url: string;
  description: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
  foundingDate: string;
  hours: DayHours[];
  showHours: boolean;
  sameAs: string[];
  offers: string[];
  notOffered: string[];
  notAffiliatedName: string;
  notAffiliatedPlace: string;
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clean(s: string | undefined | null): string {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

/** Only http and https URLs survive; anything else (javascript:, data:) is dropped. */
export function safeUrl(raw: string): string | null {
  const s = clean(raw);
  if (!s) return null;
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(s) ? s : `https://${s}`);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!u.hostname.includes('.')) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function lines(raw: string): string[] {
  return raw
    .split(/\n+/)
    .map((x) => clean(x))
    .filter(Boolean);
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const FOUNDING = /^\d{4}(-\d{2}(-\d{2})?)?$/;

function telHref(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

function time12(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hh}${suffix}` : `${hh}:${String(m).padStart(2, '0')}${suffix}`;
}

export function defaultHours(): DayHours[] {
  return DAYS.map((day) => ({
    day,
    closed: day === 'Sunday',
    opens: '09:00',
    closes: '17:00',
  }));
}

function validHours(input: FactsInput): DayHours[] {
  if (!input.showHours) return [];
  return input.hours.filter((h) => h.closed || (TIME.test(h.opens) && TIME.test(h.closes)));
}

export function buildJsonLd(input: FactsInput): Record<string, unknown> {
  const type = (BUSINESS_TYPES as readonly string[]).includes(input.type) ? input.type : 'LocalBusiness';
  const isOrg = type === 'Organization';
  const url = safeUrl(input.url);
  const out: Record<string, unknown> = { '@context': 'https://schema.org', '@type': type };
  if (url) out['@id'] = `${url.replace(/#.*$/, '')}#organization`;
  out.name = clean(input.name) || 'Your Business Name';
  if (url) out.url = url;
  if (clean(input.description)) out.description = clean(input.description);
  if (clean(input.phone)) out.telephone = clean(input.phone);
  if (clean(input.email)) out.email = clean(input.email);
  if (FOUNDING.test(clean(input.foundingDate))) out.foundingDate = clean(input.foundingDate);
  const addr: Record<string, string> = {};
  if (clean(input.street)) addr.streetAddress = clean(input.street);
  if (clean(input.locality)) addr.addressLocality = clean(input.locality);
  if (clean(input.region)) addr.addressRegion = clean(input.region);
  if (clean(input.postalCode)) addr.postalCode = clean(input.postalCode);
  if (clean(input.country)) addr.addressCountry = clean(input.country);
  if (Object.keys(addr).length) out.address = { '@type': 'PostalAddress', ...addr };

  const hours = validHours(input).filter((h) => !h.closed);
  if (!isOrg && hours.length) {
    const groups = new Map<string, Day[]>();
    for (const h of hours) {
      const key = `${h.opens}|${h.closes}`;
      groups.set(key, [...(groups.get(key) || []), h.day]);
    }
    out.openingHoursSpecification = [...groups.entries()].map(([key, days]) => {
      const [opens, closes] = key.split('|');
      return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes };
    });
  }
  const same = input.sameAs.map(safeUrl).filter((x): x is string => !!x);
  if (same.length) out.sameAs = same;
  return out;
}

const LS = new RegExp(String.fromCharCode(0x2028), "g");
const PS = new RegExp(String.fromCharCode(0x2029), "g");

/** JSON for inside a script tag: angle brackets and ampersands are unicode escaped. */
export function jsonForScript(obj: unknown): string {
  return JSON.stringify(obj, null, 2)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(LS, '\\u2028')
    .replace(PS, '\\u2029');
}

export function buildJsonLdScript(input: FactsInput): string {
  return `<script type="application/ld+json">\n${jsonForScript(buildJsonLd(input))}\n</script>`;
}

function addressLine(input: FactsInput): string {
  const cityLine = [clean(input.locality), [clean(input.region), clean(input.postalCode)].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ');
  return [clean(input.street), cityLine, clean(input.country)].filter(Boolean).join(', ');
}

function hoursText(h: DayHours): string {
  return h.closed ? `${h.day}: closed` : `${h.day}: ${time12(h.opens)} to ${time12(h.closes)}`;
}

function notAffiliatedText(input: FactsInput): string {
  const other = clean(input.notAffiliatedName);
  if (!other) return '';
  const name = clean(input.name) || 'Your Business Name';
  const place = clean(input.notAffiliatedPlace);
  return `${name} is not affiliated with ${other}${place ? ` of ${place}` : ''}. We are separate businesses with separate owners, and we cannot answer questions about their services.`;
}

export function buildFactsHtml(input: FactsInput, updated: string): string {
  const e = escapeHtml;
  const name = clean(input.name) || 'Your Business Name';
  const url = safeUrl(input.url);
  const rows: string[] = [];
  const row = (term: string, def: string) => rows.push(`    <dt>${e(term)}</dt>\n    <dd>${def}</dd>`);

  row('Name', e(name));
  if (clean(input.description)) row('What we do', e(clean(input.description)));
  const addr = addressLine(input);
  if (addr) row('Address', e(addr));
  if (clean(input.phone)) row('Phone', `<a href="tel:${e(telHref(clean(input.phone)))}">${e(clean(input.phone))}</a>`);
  if (clean(input.email)) row('Email', e(clean(input.email)));
  if (url) row('Website', `<a href="${e(url)}">${e(url)}</a>`);
  const hours = validHours(input);
  if (hours.length) row('Opening hours', `\n      <ul>\n${hours.map((h) => `        <li>${e(hoursText(h))}</li>`).join('\n')}\n      </ul>\n    `);
  if (FOUNDING.test(clean(input.foundingDate))) row('Founded', e(clean(input.foundingDate)));
  if (input.offers.length)
    row('We offer', `\n      <ul>\n${input.offers.map((o) => `        <li>${e(clean(o))}</li>`).join('\n')}\n      </ul>\n    `);
  if (input.notOffered.length)
    row('We do not offer', `\n      <ul>\n${input.notOffered.map((o) => `        <li>${e(clean(o))}</li>`).join('\n')}\n      </ul>\n    `);
  const same = input.sameAs.map(safeUrl).filter((x): x is string => !!x);
  if (same.length)
    row(
      'Official profiles',
      `\n      <ul>\n${same.map((u) => `        <li><a href="${e(u)}">${e(u.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></li>`).join('\n')}\n      </ul>\n    `
    );

  const na = notAffiliatedText(input);
  const parts = [`<section id="business-facts">`, `  <h2>Facts about ${e(name)}</h2>`, `  <dl>`, rows.join('\n'), `  </dl>`];
  if (na) parts.push(`  <p>${e(na)}</p>`);
  parts.push(`  <p>Last updated ${e(clean(updated))}.</p>`, `</section>`, '', buildJsonLdScript(input));
  return parts.join('\n');
}

export function buildPlainText(input: FactsInput, updated: string): string {
  const name = clean(input.name) || 'Your Business Name';
  const out: string[] = [`Facts about ${name}`, ''];
  out.push(`Name: ${name}`);
  if (clean(input.description)) out.push(`What we do: ${clean(input.description)}`);
  const addr = addressLine(input);
  if (addr) out.push(`Address: ${addr}`);
  if (clean(input.phone)) out.push(`Phone: ${clean(input.phone)}`);
  if (clean(input.email)) out.push(`Email: ${clean(input.email)}`);
  const url = safeUrl(input.url);
  if (url) out.push(`Website: ${url}`);
  const hours = validHours(input);
  if (hours.length) out.push('Opening hours:', ...hours.map((h) => `  ${hoursText(h)}`));
  if (FOUNDING.test(clean(input.foundingDate))) out.push(`Founded: ${clean(input.foundingDate)}`);
  if (input.offers.length) out.push('We offer:', ...input.offers.map((o) => `  ${clean(o)}`));
  if (input.notOffered.length) out.push('We do not offer:', ...input.notOffered.map((o) => `  ${clean(o)}`));
  const same = input.sameAs.map(safeUrl).filter((x): x is string => !!x);
  if (same.length) out.push('Official profiles:', ...same.map((u) => `  ${u}`));
  const na = notAffiliatedText(input);
  if (na) out.push('', na);
  out.push('', `Last updated ${clean(updated)}.`);
  return out.join('\n');
}
