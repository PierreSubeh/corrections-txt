import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/lib/spec';

export const runtime = 'nodejs';

const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get('domain')?.toLowerCase().trim();
  if (!domain || !DOMAIN_PATTERN.test(domain)) {
    return NextResponse.json({ summary: 'Enter a bare domain like example.com.' }, { status: 400 });
  }

  const candidates = [
    `https://${domain}/.well-known/corrections.json`,
    `https://${domain}/corrections.json`,
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(6000),
        headers: { 'User-Agent': 'corrections.txt validator (+https://correctionstxt.vercel.app)' },
      });
      if (!res.ok) continue;
      const file = await res.json();
      const issues = validateFile(file);
      const errors = issues.filter((i) => i.severity === 'error').length;
      return NextResponse.json({
        summary:
          errors === 0
            ? `Found a conforming corrections desk at ${url} with ${Array.isArray(file.records) ? file.records.length : 0} record(s). Loaded into the editor.`
            : `Found a corrections file at ${url}, but it has ${errors} validation error(s). Loaded into the editor for review.`,
        file,
      });
    } catch {
      // try next
    }
  }

  return NextResponse.json({
    summary: `No corrections desk found on ${domain}. Checked /.well-known/corrections.json and /corrections.json. Use the wizard to create one.`,
  });
}
