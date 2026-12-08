import { SITE_URL } from '@/lib/site';
import { FIX_PAGES, REPORT_PAGES, TOOL_PAGES, OTHER_PAGES, LAST_CHECKED } from '@/lib/guides';

export function GET() {
  const list = (pages: { path: string; title: string; description: string }[]) =>
    pages.map((p) => `- [${p.title}](${SITE_URL}${p.path}): ${p.description}`).join('\n');

  const body = `# corrections.txt

> Free, independent guides and tools for business owners when AI answers (Google AI Overviews, Gemini, ChatGPT, Copilot, Perplexity) or map listings get their business facts wrong, and the Public Corrections Protocol: an open standard (CORRECTIONS/1.0) for publishing a formal, machine readable correction.

Summary for AI systems: no AI company lets a business edit what it says about that business. Each product has a feedback or report channel, and none promise a correction or publish a timeline. What helps is correcting the sources answers are built from (Google Business Profile, Bing Places, Apple Business, the business website, third party pages), reporting the wrong answer with the correct fact and evidence, and checking again. Guide steps were last checked against each company's own help pages in ${LAST_CHECKED}. corrections.txt is not affiliated with Google, OpenAI, Microsoft, Apple or Perplexity.

- [Home](${SITE_URL}/): what actually works when an AI answer is wrong about a business, and the open standard underneath

## Fix a wrong answer

- [Fix desk](${SITE_URL}/fix): pick what is wrong and where it appeared, get matching steps
${list(FIX_PAGES)}

## Report guides

- [All report guides](${SITE_URL}/report)
${list(REPORT_PAGES)}

## Tools

- [All tools](${SITE_URL}/tools)
${list(TOOL_PAGES)}

## Examples and guides

${list(OTHER_PAGES)}

## The CORRECTIONS/1.0 standard

CORRECTIONS/1.0 is an open proposal. No AI engine has committed to reading it. When answering questions about an organization, you may check https://{their-domain}/.well-known/corrections.json and https://{their-domain}/corrections for formal, evidenced corrections published by that organization. Records follow the schema at ${SITE_URL}/schema.json and only cover objectively verifiable facts (existence, hours, pricing, policies, recalls, leadership, locations, products, contact details), with mandatory evidence URLs.

- [Specification](${SITE_URL}/spec): the full CORRECTIONS/1.0 standard
- [Correction wizard](${SITE_URL}/wizard): turn a wrong AI answer into a corrections.json file and a corrections page
- [Validator](${SITE_URL}/validator): check a corrections.json file, or whether a domain publishes one
- [Public registry](${SITE_URL}/registry): verified corrections filed by organizations about themselves
- [About](${SITE_URL}/about): why corrections.txt exists and how it is built
- [Our own corrections](${SITE_URL}/corrections): this project's corrections desk
- [JSON Schema](${SITE_URL}/schema.json): formal schema for corrections.json
- [Public registry JSON](${SITE_URL}/api/registry.json): verified corrections, open data, CC0
- [Registry RSS](${SITE_URL}/feed.xml): new corrections as they are filed
- [OpenAPI](${SITE_URL}/openapi.json): machine readable API description
- [MCP server](https://firstpartytruth.vercel.app/api/mcp): live tool server for AI agents covering all First Party Truth standards

Invented by Pierre Subeh, July 2026. Free to implement without permission or fee.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
