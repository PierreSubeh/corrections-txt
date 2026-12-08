import { trackUse } from '@/lib/track';
import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/lib/spec';
import { fetchCorrectionsFile } from '@/lib/fetch-corrections';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
const USER_AGENT = 'corrections.txt validator (+https://correctionstxt.vercel.app)';

export async function GET(req: NextRequest) {
  const limit = rateLimit(`check:${clientIp(req.headers)}`, 20, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { summary: `Too many checks from your address. Try again in ${limit.retryAfter} seconds.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
    );
  }

  const domain = req.nextUrl.searchParams.get('domain')?.toLowerCase().trim();
  if (!domain || domain.length > 253 || !DOMAIN_PATTERN.test(domain)) {
    return NextResponse.json({ summary: 'Enter a bare domain like example.com.' }, { status: 400 });
  }

  // safeFetch refuses private, loopback, link local and metadata targets,
  // on the first request and on every redirect.
  const { found, refused } = await fetchCorrectionsFile(domain, USER_AGENT);
  trackUse('tool_use', req, { tool: 'corrections_check', result: found ? 'found' : refused ? 'refused' : 'none' });
  if (found) {
    const file = found.file as { records?: unknown };
    const issues = validateFile(found.file);
    const errors = issues.filter((i) => i.severity === 'error').length;
    return NextResponse.json({
      summary:
        errors === 0
          ? `Found a conforming corrections desk at ${found.url} with ${Array.isArray(file?.records) ? file.records.length : 0} record(s). Loaded into the editor.`
          : `Found a corrections file at ${found.url}, but it has ${errors} validation error(s). Loaded into the editor for review.`,
      file: found.file,
    });
  }

  if (refused) {
    return NextResponse.json(
      { summary: `${domain} was not checked: it points to a private or reserved address, or redirects somewhere that is not allowed.` },
      { status: 422 }
    );
  }

  return NextResponse.json({
    summary: `No corrections desk found on ${domain}. Checked /.well-known/corrections.json and /corrections.json. Use the wizard to create one.`,
  });
}
