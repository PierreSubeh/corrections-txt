// Fetches a publisher's corrections.json from the two locations
// CORRECTIONS/1.0 allows. Every request goes through safeFetch, which refuses
// private, loopback, link local and metadata addresses (including after a
// redirect), non http(s) schemes, odd ports, oversized bodies and slow hosts.
import { safeFetch } from '@/lib/safe-fetch';

export const CORRECTIONS_PATHS = ['/.well-known/corrections.json', '/corrections.json'] as const;

export interface CorrectionsFetch {
  url: string;
  file: unknown;
}

export interface CorrectionsResult {
  found: CorrectionsFetch | null;
  /** Set when safeFetch refused the target (private address, bad redirect, etc.). */
  refused: string | null;
}

/** True when a redirect stayed on the publisher's own domain (or its www host). */
function sameSite(finalUrl: string, domain: string): boolean {
  try {
    const host = new URL(finalUrl).hostname.toLowerCase();
    const bare = domain.replace(/^www\./, '');
    return host === bare || host === `www.${bare}`;
  } catch {
    return false;
  }
}

/**
 * @param requireSameSite when true (registry verification), a file reached by
 * redirecting to another domain does not count as published by this domain.
 */
export async function fetchCorrectionsFile(
  domain: string,
  userAgent: string,
  requireSameSite = false
): Promise<CorrectionsResult> {
  let refused: string | null = null;
  for (const path of CORRECTIONS_PATHS) {
    const url = `https://${domain}${path}`;
    const res = await safeFetch(url, { userAgent, accept: 'application/json', timeoutMs: 6000 });
    if (res.error && (res.error.kind === 'blocked' || res.error.kind === 'bad-url')) {
      refused = res.error.message;
      continue;
    }
    if (!res.ok || res.truncated) continue;
    if (requireSameSite && !sameSite(res.finalUrl, domain)) continue;
    try {
      return { found: { url: res.finalUrl, file: JSON.parse(res.body) }, refused: null };
    } catch {
      // not JSON; try the next location
    }
  }
  return { found: null, refused };
}
