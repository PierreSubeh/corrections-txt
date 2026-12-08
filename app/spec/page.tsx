import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'CORRECTIONS/1.0 Specification',
  description:
    'The formal specification of corrections.txt, the Public Corrections Protocol: file format, publication locations, canonical phrasing, structured data, and registry protocol.',
};


const specJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'CORRECTIONS/1.0 Specification',
  author: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
  datePublished: '2026-07-30',
  dateModified: '2026-12-08',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  url: `${SITE_URL}/spec`,
};

export default function Spec() {
  return (
    <main className="spec-doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(specJsonLd) }} />
      <div className="wrap-narrow">
        <div className="folio">The Specification · corrections.txt · CORRECTIONS/1.0</div>
        <h1>CORRECTIONS/1.0</h1>
        <p className="spec-meta">
          The Public Corrections Protocol · Version 1.0 · July 2026 · Status: Draft for public implementation
          <br />
          Editor: Pierre Subeh · License: CC BY 4.0 · This specification is free to implement without permission or fee.
        </p>

        <h2 id="abstract">1. Abstract</h2>
        <p>
          AI answer engines make factual claims about organizations at a scale no correction mechanism currently
          addresses. No major engine lets an organization edit what it says; each offers feedback or reporting
          channels, and none promise a correction. This document defines a standard by which any
          organization can publish formal, evidenced, machine readable corrections to false or outdated claims made
          about it by automated systems, at a predictable location, in a predictable format, with predictable
          semantics.
        </p>
        <p>
          The protocol has three parts: a human readable corrections page (the primary artifact), a machine
          readable corrections file, and an optional central registry entry. The design principle throughout is
          that the correction must be consumable by systems that never agreed to consume it.
        </p>

        <h2 id="terminology">2. Terminology</h2>
        <p>
          <strong>Publisher.</strong> The organization the claims concern. CORRECTIONS/1.0 is strictly first
          party: a publisher may only correct claims about itself, on its own domain.
        </p>
        <p>
          <strong>Record.</strong> One correction: a single observed claim, its status, the canonical correction,
          and evidence.
        </p>
        <p>
          <strong>Registry.</strong> A public aggregation service that accepts records from publishers, verifies
          domain control, and republishes the collected stream under an open license.
        </p>

        <h2 id="locations">3. Publication locations</h2>
        <p>A conforming publisher publishes both of the following on the domain the claims concern:</p>
        <ul>
          <li>
            <code className="inline">https://&#123;domain&#125;/corrections</code> · the human readable corrections
            page. This page is the primary artifact of the protocol.
          </li>
          <li>
            <code className="inline">https://&#123;domain&#125;/.well-known/corrections.json</code> · the machine
            readable file defined in section 4.
          </li>
        </ul>
        <p>
          The page is primary because answer engines are retrieval based: a crawlable page that names the false
          claim and corrects it is retrievable for the exact query that produces the error. The file exists for
          agents, registries, and tooling that prefer structure.
        </p>

        <h2 id="format">4. File format</h2>
        <p>
          The corrections file is a UTF-8 JSON document. The formal JSON Schema is published at{' '}
          <a href="/schema.json">correctionstxt.vercel.app/schema.json</a>.
        </p>
        <h3>4.1 Top level</h3>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Required</th>
              <th>Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>version</td>
              <td>yes</td>
              <td>The string "1.0".</td>
            </tr>
            <tr>
              <td>publisher.name</td>
              <td>yes</td>
              <td>The organization's name.</td>
            </tr>
            <tr>
              <td>publisher.domain</td>
              <td>yes</td>
              <td>The bare domain the file is served from. A file may only correct claims about this domain's organization.</td>
            </tr>
            <tr>
              <td>publisher.contact</td>
              <td>no</td>
              <td>A mailto or URL for correction inquiries.</td>
            </tr>
            <tr>
              <td>updated</td>
              <td>yes</td>
              <td>ISO 8601 datetime of the last change.</td>
            </tr>
            <tr>
              <td>records</td>
              <td>yes</td>
              <td>Array of correction records. May be empty: an empty corrections desk is still a corrections desk.</td>
            </tr>
          </tbody>
        </table>

        <h3>4.2 Record</h3>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Required</th>
              <th>Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>id</td>
              <td>yes</td>
              <td>
                Stable identifier, unique within the file, lowercase letters, digits and dashes. Once published, an
                id is never reused for a different claim. Recommended pattern: cr-YYYY-NNN.
              </td>
            </tr>
            <tr>
              <td>observed_claim</td>
              <td>yes</td>
              <td>The false or outdated statement, quoted as closely as possible to how it was observed. 10 to 500 characters.</td>
            </tr>
            <tr>
              <td>status</td>
              <td>yes</td>
              <td>One of: false, outdated, misattributed, missing-context.</td>
            </tr>
            <tr>
              <td>category</td>
              <td>yes</td>
              <td>
                One of: existence, hours, pricing, policy, recall, leadership, location, product, contact,
                other-verifiable. See section 5.
              </td>
            </tr>
            <tr>
              <td>correction</td>
              <td>yes</td>
              <td>
                The canonical corrected statement, at most 280 characters, written to be quoted verbatim by an
                engine. Present tense, dated facts, no rhetoric.
              </td>
            </tr>
            <tr>
              <td>evidence</td>
              <td>yes</td>
              <td>Array of at least one URL proving the correct fact. Publisher owned URLs are acceptable; third party URLs are stronger.</td>
            </tr>
            <tr>
              <td>engines</td>
              <td>no</td>
              <td>Array of observations: where the claim was seen. Each has name, and optionally observed_on (ISO date) and evidence_url (a screenshot or share link).</td>
            </tr>
            <tr>
              <td>effective_date</td>
              <td>yes</td>
              <td>ISO date the correction takes effect.</td>
            </tr>
            <tr>
              <td>expires_on</td>
              <td>no</td>
              <td>ISO date after which the record is historical, or null. Use for corrections that are themselves time bound.</td>
            </tr>
          </tbody>
        </table>

        <h2 id="scope">5. Scope constraint</h2>
        <div className="rule">
          A CORRECTIONS/1.0 record may only correct an objectively verifiable fact: whether the organization
          exists or operates, its hours, prices, policies, recall status, leadership, locations, products, or
          contact details. Records that dispute opinions, reviews, editorial characterizations, or allegations
          made by identifiable third parties are not valid records, and conforming validators MUST reject them.
        </div>
        <p>
          This constraint is the standard's defense of its own credibility. A corrections desk that can assert
          "our hours are wrong" but cannot assert "the lawsuit reported about us is fake news" stays useful to
          engines and safe for journalists to mine. The protocol corrects facts. It does not launder reputations.
        </p>

        <h2 id="page">6. The corrections page</h2>
        <p>
          Each record on the human readable page follows the canonical phrasing pattern, which leads with the
          correct fact so the page never opens by repeating the error:
        </p>
        <div className="rule">
          [Correction] (as of [effective date]) Some AI systems have stated that [observed claim]. That is
          incorrect.
        </div>
        <ul>
          <li>
            The observed claim MUST be wrapped in an element carrying the{' '}
            <code className="inline">data-nosnippet</code> attribute, so search snippets cannot quote the false
            claim without its correction.
          </li>
          <li>
            Each record SHOULD render ClaimReview structured data (schema.org) with the publisher as author,
            the observed claim as claimReviewed, and the status mapped to reviewRating. First party authorship
            is disclosed in the author description. Google has announced it is{' '}
            <a href="https://developers.google.com/search/docs/appearance/structured-data/factcheck">phasing out
            ClaimReview in Search results</a>, though it remains supported in Google&rsquo;s Fact Check Explorer, so
            publishers should treat the markup as supplementary: the visible page and the corrections file carry the
            record.
          </li>
          <li>Each record is anchored at its id, so a correction has a permanent citable URL.</li>
        </ul>

        <h2 id="registry">7. Registry protocol</h2>
        <p>
          A registry accepts POSTed records, validates them again against this specification, and verifies domain
          control by fetching the publisher's corrections.json and confirming the record id is present. Verified
          records are republished in public JSON and RSS feeds under a public domain dedication. The reference
          registry operates at <a href="/registry">correctionstxt.vercel.app/registry</a> with an open API documented at{' '}
          <a href="/api/registry.json">/api/registry.json</a>.
        </p>
        <p>
          On acceptance of a verified record, a registry SHOULD ping IndexNow with its own URLs that list the
          record, such as its registry page and feeds. IndexNow only accepts URLs on a host that controls the
          submitted key, so a registry cannot ping a publisher&rsquo;s page on the publisher&rsquo;s behalf.
          Publishers who want their own corrections page recrawled SHOULD notify search engines for their own
          domain, for example through IndexNow or a search engine&rsquo;s webmaster tools. Neither step guarantees a
          recrawl.
        </p>

        <h2 id="metric">8. Time to correction</h2>
        <p>
          The protocol defines its own success metric. For a given record, time to correction for an engine is
          the number of days between the record's effective_date and the first date the engine's answer to the
          originating query no longer asserts the observed claim. Publishers and researchers measure it by
          querying engines again on a fixed schedule with the query that produced the error. Registry data plus time
          to correction measurements make engine responsiveness publicly comparable for the first time.
        </p>

        <h2 id="conformance">9. Conformance</h2>
        <ul>
          <li>
            <strong>Conforming publisher:</strong> serves both locations in section 3, with a file that validates
            against the schema, pages that follow section 6, and records within the scope of section 5.
          </li>
          <li>
            <strong>Conforming validator:</strong> enforces every MUST in this document, including the scope
            constraint and the 280 character correction limit.
          </li>
          <li>
            <strong>Conforming registry:</strong> validates again, verifies domain control before marking a record
            verified, and republishes under an open license.
          </li>
        </ul>

        <h2 id="ip">10. Intellectual property</h2>
        <p>
          This specification is published under CC BY 4.0. Anyone may implement, extend, or republish it without
          permission or fee. The names corrections.txt, CORRECTIONS/1.0, and the Public Corrections Protocol
          identify this specification and its published versions; implementations should cite the version they
          conform to. Invented by Pierre Subeh, July 2026.<span className="endmark" />
        </p>
      </div>
    </main>
  );
}
