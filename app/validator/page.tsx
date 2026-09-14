import type { Metadata } from 'next';
import ValidatorClient from './validator-client';

export const metadata: Metadata = {
  title: 'Validator',
  description:
    'Validate a corrections.json file against CORRECTIONS/1.0, or check any live domain for a conforming corrections desk.',
};

export default function ValidatorPage() {
  return (
    <main>
      <section className="hero" style={{ padding: '0 0 56px' }}>
        <div className="wrap">
          <div className="folio">Standards Desk · corrections.txt · The Validator</div>
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.4vw, 52px)' }}>
            Check a file. Check a domain.
          </h1>
          <p className="lede">
            Paste a corrections.json to validate it against CORRECTIONS/1.0, or enter a domain to check its live
            corrections desk. Every rule in the specification is enforced, including the scope constraint.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <ValidatorClient />
        </div>
      </section>
    </main>
  );
}
