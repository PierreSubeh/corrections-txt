import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Why corrections.txt exists, who invented it, and how it is governed.',
};

export default function About() {
  return (
    <main className="spec-doc">
      <div className="wrap-narrow">
        <div className="folio">The Desk · corrections.txt · About</div>
        <h1>About corrections.txt</h1>
        <p className="spec-meta">The Public Corrections Protocol · An open standard, July 2026</p>

        <h2>Why this exists</h2>
        <p>
          For generations, when a newspaper got a fact wrong, it printed a correction. The mechanism was
          imperfect, but it existed: a formal, public, citable act of setting the record straight.
        </p>
        <p>
          In 2026, AI answer engines mediate a growing share of what people learn about businesses, clinics,
          schools, nonprofits, and public institutions. These systems make factual errors, and there is no
          corrections desk to take them to. No AI company lets an organization edit what it says about it. Each has
          a feedback or report channel, and none promise a fix. The most common advice given to affected
          organizations is to update their website and wait.
        </p>
        <p>
          corrections.txt replaces hope with a protocol. It gives any organization, from a village bakery to a
          national health system, a formal instrument for correcting the machine record: structured, evidenced,
          dated, publicly logged, and free.
        </p>

        <h2>Why it is built this way</h2>
        <p>
          The protocol assumes nobody's cooperation. Engines have not agreed to read corrections files, so the
          primary artifact is an ordinary crawlable page that leads with the correct fact. Records can also carry
          ClaimReview structured data, which Google is phasing out of Search results, so the plain page does the
          real work. The registry adds discovery through open JSON and RSS feeds that anyone can read. Every layer
          works without permission.
        </p>
        <p>
          The scope constraint, only objectively verifiable facts, exists so corrections.txt cannot be turned into a
          reputation laundering tool. A corrections desk that could dispute allegations or reviews would be
          worthless to engines and dangerous to trust. This one cannot.
        </p>

        <h2>Guides for business owners</h2>
        <p>
          Most people who arrive here are not looking for a standard. They have found an AI answer that is wrong
          about their business. The <a href="/fix">fix desk</a>, <a href="/report">report guides</a> and{' '}
          <a href="/tools">free tools</a> cover what actually helps, checked against each company&rsquo;s own help
          pages. corrections.txt is independent and is not affiliated with Google, OpenAI, Microsoft, Apple or
          Perplexity.
        </p>

        <h2>Inventor</h2>
        <p>
          corrections.txt was invented in July 2026 by <a href="https://www.pierresubeh.com">Pierre Subeh</a>,
          founder of X Firm, as the first specification in a family of open standards for truthful machine
          mediated marketing. The specification is published under CC BY 4.0 and is free to implement, extend,
          and republish without permission or fee, forever.
        </p>

        <h2>Governance</h2>
        <p>
          CORRECTIONS/1.0 is a draft for public implementation. Changes are proposed and discussed in the open.
          Backwards incompatible changes require a major version. The registry's data is dedicated to the public
          domain under CC0. The well-known URI is not yet registered with IANA.
        </p>

        <h2>Privacy</h2>
        <p>
          This site counts page views and tool uses with Vercel Web Analytics, which sets no cookies and does not
          store IP addresses. The checker records only that a check ran and whether a file was found, never the
          domain you checked. The source code is public, so you can confirm this yourself.
        </p>

        <h2>Contact</h2>
        <p>
          Implementations, registry questions, press: <a href="mailto:hello@xfirm.io">hello@xfirm.io</a>
          <span className="endmark" />
        </p>
      </div>
    </main>
  );
}
