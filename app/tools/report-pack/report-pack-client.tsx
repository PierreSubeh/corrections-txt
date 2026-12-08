'use client';

import { useMemo, useState } from 'react';
import CopyButton from '@/app/_components/copy-button';
import {
  ENGINES,
  ENGINE_ORDER,
  buildAllReports,
  evidenceLog,
  parseEvidence,
  screenshotChecklist,
  wizardLink,
  type EngineKey,
  type ReportInput,
} from '@/lib/report-pack';
import { CATEGORIES } from '@/lib/spec';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

type Tab = 'reports' | 'checklist' | 'log' | 'json';

export default function ReportPackClient() {
  const [businessName, setBusinessName] = useState('');
  const [website, setWebsite] = useState('');
  const [wrongClaim, setWrongClaim] = useState('');
  const [correctFact, setCorrectFact] = useState('');
  const [evidenceRaw, setEvidenceRaw] = useState('');
  const [query, setQuery] = useState('');
  const [seenOn, setSeenOn] = useState(todayIso());
  const [engines, setEngines] = useState<EngineKey[]>(['google-ai-overview']);
  const [category, setCategory] = useState('other-verifiable');
  const [tab, setTab] = useState<Tab>('reports');

  const input: ReportInput = useMemo(
    () => ({
      businessName,
      website,
      wrongClaim,
      correctFact,
      evidence: parseEvidence(evidenceRaw),
      query,
      seenOn,
      engines,
      category,
    }),
    [businessName, website, wrongClaim, correctFact, evidenceRaw, query, seenOn, engines, category]
  );

  const reports = useMemo(() => buildAllReports(input), [input]);
  const checklist = useMemo(() => screenshotChecklist(engines), [engines]);
  const log = useMemo(() => evidenceLog(input, todayIso()), [input]);
  const wizard = useMemo(() => wizardLink(input), [input]);
  const rawEvidenceCount = evidenceRaw.split(/\s+/).filter(Boolean).length;
  const ready = businessName.trim() && wrongClaim.trim() && correctFact.trim();

  function toggle(e: EngineKey) {
    setEngines((cur) => (cur.includes(e) ? cur.filter((x) => x !== e) : [...cur, e]));
  }

  return (
    <div className="tool-layout">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Report details">
        <div className="field-row">
          <div className="field">
            <label htmlFor="rp-name">Business name</label>
            <input id="rp-name" type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Harbor Point Clinic" />
          </div>
          <div className="field">
            <label htmlFor="rp-site">Website</label>
            <input id="rp-site" type="text" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="harborpointclinic.com" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="rp-claim">What did the AI say?</label>
          <textarea id="rp-claim" rows={3} value={wrongClaim} onChange={(e) => setWrongClaim(e.target.value)} placeholder="Harbor Point Clinic is permanently closed" />
          <p className="hint">Quote the wrong part as closely as you can. Leave out anything that is correct.</p>
        </div>

        <div className="field">
          <label htmlFor="rp-fact">What is true?</label>
          <textarea id="rp-fact" rows={3} value={correctFact} onChange={(e) => setCorrectFact(e.target.value)} placeholder="Harbor Point Clinic is open Monday to Saturday at 410 Marina Way." />
          <p className="hint">One or two plain sentences. Facts only, no opinions about the engine.</p>
        </div>

        <div className="field">
          <label htmlFor="rp-evidence">Evidence links (one per line)</label>
          <textarea id="rp-evidence" rows={3} value={evidenceRaw} onChange={(e) => setEvidenceRaw(e.target.value)} placeholder="https://harborpointclinic.com/contact" />
          <p className="hint">
            Pages that prove the correct fact: your Business Profile, contact page, a registry listing.
            {rawEvidenceCount > input.evidence.length ? ' Some lines are not full http or https links and were skipped.' : ''}
          </p>
        </div>

        <div className="field">
          <label htmlFor="rp-query">The question or search you used</label>
          <input id="rp-query" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="is harbor point clinic open" />
        </div>

        <div className="field">
          <span className="picker-label" style={{ borderTop: 'none', paddingTop: 0, marginBottom: 8 }}>Where did you see it?</span>
          <div className="checks">
            {ENGINE_ORDER.map((e) => (
              <label key={e}>
                <input type="checkbox" checked={engines.includes(e)} onChange={() => toggle(e)} /> {ENGINES[e].label}
              </label>
            ))}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="rp-date">Date you saw it</label>
            <input id="rp-date" type="date" value={seenOn} onChange={(e) => setSeenOn(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="rp-cat">Type of fact</label>
            <select id="rp-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c.replace('-', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="hint" style={{ fontSize: 13, color: 'var(--ink-faint)' }}>
          Nothing you type leaves your browser. There is no submit button and nothing is stored.
        </p>
      </form>

      <div className="tool-panel">
        <div className="tool-tabs" role="tablist" aria-label="Outputs">
          {(
            [
              ['reports', 'Report text'],
              ['checklist', 'Screenshots'],
              ['log', 'Evidence log'],
              ['json', 'corrections.json'],
            ] as const
          ).map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'reports' ? (
          <div>
            {!ready ? <p className="tool-empty">Fill in the business name, what the AI said and what is true. The text updates as you type.</p> : null}
            {reports.map((r) => (
              <div key={r.engine}>
                <h3>{ENGINES[r.engine].label}</h3>
                <p className="engine-where">
                  {ENGINES[r.engine].where} <a href={ENGINES[r.engine].guide}>Guide</a>
                </p>
                <div className="copyblock">
                  <div className="copyblock-head">
                    <span className={`count-line${r.length > r.limit ? ' over' : ''}`}>
                      {r.length} of about {r.limit} characters{r.shortened ? ' · shortened to fit' : ''}
                    </span>
                    <CopyButton text={r.text} />
                  </div>
                  <pre className="code">{r.text}</pre>
                </div>
              </div>
            ))}
            <p className="copyblock-note">
              The companies do not publish exact limits for their feedback boxes. These targets keep each report short
              enough to fit and to be read.
            </p>
          </div>
        ) : null}

        {tab === 'checklist' ? (
          <div>
            <ul className="checklist">
              {checklist.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="copyblock">
              <div className="copyblock-head">
                <span>Checklist as text</span>
                <CopyButton text={checklist.map((c) => `[ ] ${c}`).join('\n')} />
              </div>
            </div>
          </div>
        ) : null}

        {tab === 'log' ? (
          <div className="copyblock">
            <div className="copyblock-head">
              <span>Dated evidence log</span>
              <CopyButton text={log} />
            </div>
            <pre className="code">{log}</pre>
            <p className="copyblock-note">Paste it into a note or a document, and add a line every time you check.</p>
          </div>
        ) : null}

        {tab === 'json' ? (
          <div style={{ marginTop: 22 }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--ink-soft)' }}>
              If you publish a website, you can also post a formal correction on it under the open CORRECTIONS/1.0
              standard. The wizard opens with what you typed here already filled in.
            </p>
            <div className="btn-row" style={{ marginTop: 18 }}>
              <a className="btn primary" href={wizard}>
                Also generate my corrections.json
              </a>
            </div>
            <p className="copyblock-note" style={{ marginTop: 12 }}>
              The link carries your entries after the # in its address, a part browsers do not send to any server,
              so the wizard reads them in your browser. Nothing is published unless you choose to submit it to the
              registry.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
