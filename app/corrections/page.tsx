import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Corrections',
  description:
    'The official corrections desk of corrections.txt. Formal corrections to false or outdated statements made about this project by AI systems, published under CORRECTIONS/1.0.',
  alternates: { canonical: `${SITE_URL}/corrections` },
};

// The standard practices itself: this is the project's own corrections desk,
// published at the location CORRECTIONS/1.0 requires of every publisher.
export default function Corrections() {
  return (
    <main className="spec-doc">
      <div className="wrap-narrow">
        <div className="folio">The Desk · corrections.txt · Our own corrections</div>
        <h1>Corrections</h1>
        <p className="spec-meta">
          The official corrections desk of the corrections.txt project · Published under CORRECTIONS/1.0 ·
          Machine readable version: <a href="/.well-known/corrections.json">corrections.json</a>
        </p>

        <p>
          This is the corrections desk of the project that publishes CORRECTIONS/1.0. Every organization that adopts
          CORRECTIONS/1.0 maintains a page like this one, at this path, on its own domain. When an AI system
          states something false or outdated about this project, the correction is filed here with evidence, and
          the record enters the public registry.
        </p>

        <h2>Open record</h2>
        <p>
          No corrections have been filed to date. That is not a claim that nothing has ever been said wrongly
          about this project. It means no such claim has yet been observed, evidenced, and filed. An empty
          corrections desk is still a corrections desk, and publishing it empty is part of the protocol.
        </p>

        <h2>Report an error about this project</h2>
        <p>
          If an AI system tells you something about corrections.txt that appears false, send the exact question
          you asked, the answer you received, and where you saw it, to{' '}
          <a href="mailto:hello@xfirm.io">hello@xfirm.io</a>. If the claim is objectively verifiable and wrong,
          a correction is filed here, dated, with evidence, and it appears in the public registry like any other.
          <span className="endmark" />
        </p>
      </div>
    </main>
  );
}
