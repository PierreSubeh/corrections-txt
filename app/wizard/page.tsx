import type { Metadata } from 'next';
import WizardClient from './wizard-client';

export const metadata: Metadata = {
  title: 'Correction Wizard',
  description:
    'Turn a wrong AI answer into a formal correction in minutes: a valid corrections.json, a ready to publish corrections page, and a registry entry.',
};

export default function WizardPage() {
  return (
    <main>
      <section className="hero" style={{ padding: '0 0 56px' }}>
        <div className="wrap">
          <div className="folio">Filing Desk · corrections.txt · The Correction Wizard</div>
          <h1 className="display" style={{ fontSize: 'clamp(34px, 4.4vw, 52px)' }}>
            An AI said something false about you. Correct the record.
          </h1>
          <p className="lede">
            Fill in what was said and what is true. The wizard produces everything CORRECTIONS/1.0 requires: a valid
            corrections.json, a ready to publish corrections page with structured data, and an entry on the public
            registry.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <WizardClient />
        </div>
      </section>
    </main>
  );
}
