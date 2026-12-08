# corrections.txt

Free guides and tools for businesses when an AI answer gets their facts wrong, and **CORRECTIONS/1.0**, an open standard for publishing a public, machine readable correction on your own domain.

**Live site:** https://correctionstxt.vercel.app

Part of the [First Party Truth](https://firstpartytruth.vercel.app) family of open standards, alongside [offers.txt](https://offerstxt.vercel.app) and [Open Origin Codes](https://darkshare-ooc.vercel.app).

## What is on the site

| Section | What it does |
|---|---|
| [/fix](https://correctionstxt.vercel.app/fix) | Step by step fixes for the most common problems: an AI Overview that is wrong, an assistant that says you closed, wrong hours or phone number, a summary of your reviews that misleads, confusion with another business, and how to hide AI Overviews in your own searches. |
| [/report](https://correctionstxt.vercel.app/report) | How to report a wrong answer to Google AI Overviews, Gemini, ChatGPT, Copilot, Perplexity and the Google Business Profile description, with links to each official help page. |
| [/tools](https://correctionstxt.vercel.app/tools) | A business facts page generator and a report pack that prepares the evidence each engine asks for. |
| [/wizard](https://correctionstxt.vercel.app/wizard), [/validator](https://correctionstxt.vercel.app/validator) | Build and check a corrections file. |
| [/registry](https://correctionstxt.vercel.app/registry) | A public registry of verified corrections files, with RSS and JSON feeds (CC0). |
| [/spec](https://correctionstxt.vercel.app/spec) | The CORRECTIONS/1.0 specification and [JSON Schema](https://correctionstxt.vercel.app/schema.json). |

## The standard in one minute

Publish a JSON file at `https://yourdomain.com/.well-known/corrections.json`:

```json
{
  "version": "1.0",
  "publisher": { "name": "Example Bakery", "domain": "examplebakery.com", "contact": "mailto:press@examplebakery.com" },
  "updated": "2026-12-08T12:00:00Z",
  "records": [
    {
      "id": "cr-2026-001",
      "observed_claim": "Example Bakery is permanently closed.",
      "status": "false",
      "category": "existence",
      "correction": "Example Bakery is open Tuesday to Sunday at 12 Main Street.",
      "evidence": ["https://examplebakery.com/visit"],
      "engines": [{ "name": "google-ai-overviews", "observed_on": "2026-12-01" }],
      "effective_date": "2026-12-01"
    }
  ]
}
```

Only objectively verifiable categories are allowed (existence, hours, pricing, policy, recall, leadership, location, product, contact). Opinions and reviews are out of scope by design.

**Honest status:** no search or answer engine has committed to reading corrections.txt yet. It is a proposal that makes a correction easy to find, cite and verify. The site's guides cover what works today with each engine.

## Run it locally

```bash
npm install
cp .env.example .env.local   # add a Postgres connection string to use the registry
npm run dev
```

Requires Node 20 or later. Built with Next.js 15 (app router). The registry uses Postgres through `@neondatabase/serverless`; every page except the registry works without a database.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string for the registry (optional for local work). |
| `SITE_URL` | Public base URL used for canonical links, feeds and sitemaps. Defaults to the live site. |

## Contributing

Issues and pull requests are welcome, especially corrections to the engine reporting steps, which change often. Please link the official help page that shows the current flow.

## License

- Code: [MIT](LICENSE)
- Specification text: [CC BY 4.0](LICENSE-SPEC)
- Registry data and feeds: CC0 1.0

Created by Pierre Subeh.
