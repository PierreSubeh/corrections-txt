'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  validateFile,
  buildCorrectionsHtml,
  canonicalPhrasing,
  type CorrectionsFile,
  type CorrectionRecord,
  CATEGORIES,
  STATUSES,
  ENGINE_NAMES,
} from '@/lib/spec';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function WizardClient() {
  const [orgName, setOrgName] = useState('');
  const [domain, setDomain] = useState('');
  const [claim, setClaim] = useState('');
  const [status, setStatus] = useState<string>('false');
  const [category, setCategory] = useState<string>('existence');
  const [correction, setCorrection] = useState('');
  const [evidence, setEvidence] = useState('');
  const [engine, setEngine] = useState('chatgpt');
  const [observedOn, setObservedOn] = useState(todayIso());
  const [tab, setTab] = useState<'json' | 'page' | 'submit'>('json');
  const [submitState, setSubmitState] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  // Prefill from the AI error report generator (/tools/report-pack). The
  // values arrive in the URL fragment, which browsers do not send to the
  // server. Only known values are accepted; everything stays in the browser.
  useEffect(() => {
    const p = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    if (![...p.keys()].length) return;
    const text = (k: string, max: number) => (p.get(k) || '').slice(0, max);
    if (p.get('org')) setOrgName(text('org', 200));
    if (p.get('domain')) setDomain(text('domain', 253));
    if (p.get('claim')) setClaim(text('claim', 500));
    if (p.get('correction')) setCorrection(text('correction', 1000));
    if (p.get('evidence')) setEvidence(text('evidence', 4000));
    const eng = p.get('engine');
    if (eng && (ENGINE_NAMES as readonly string[]).includes(eng)) setEngine(eng);
    const cat = p.get('category');
    if (cat && (CATEGORIES as readonly string[]).includes(cat)) setCategory(cat);
    const obs = p.get('observed');
    if (obs && /^\d{4}-\d{2}-\d{2}$/.test(obs)) setObservedOn(obs);
  }, []);

  const record: CorrectionRecord = useMemo(
    () => ({
      id: `cr-${new Date().getFullYear()}-001`,
      observed_claim: claim.trim(),
      status: status as CorrectionRecord['status'],
      category: category as CorrectionRecord['category'],
      correction: correction.trim(),
      evidence: evidence
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean),
      engines: [{ name: engine, observed_on: observedOn }],
      effective_date: todayIso(),
    }),
    [claim, status, category, correction, evidence, engine, observedOn]
  );

  const file: CorrectionsFile = useMemo(
    () => ({
      version: '1.0',
      publisher: { name: orgName.trim() || 'Your Organization', domain: domain.trim().toLowerCase() || 'example.com' },
      updated: new Date().toISOString(),
      records: [record],
    }),
    [orgName, domain, record]
  );

  const issues = useMemo(() => validateFile(JSON.parse(JSON.stringify(file))), [file]);
  const errors = issues.filter((i) => i.severity === 'error');
  const ready = errors.length === 0 && claim && correction && domain && orgName;

  const json = useMemo(() => JSON.stringify(file, null, 2), [file]);
  const html = useMemo(() => (ready ? buildCorrectionsHtml(file) : ''), [file, ready]);

  async function copy(text: string, which: string) {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    setTimeout(() => setCopied(null), 1600);
  }

  async function submitToRegistry() {
    setSubmitState('Submitting to the public registry...');
    try {
      const res = await fetch('/api/registry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publisher: file.publisher, record }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitState(
          data.verified
            ? 'Accepted and verified. Your corrections.json was found live on your domain. The record is now on the public registry.'
            : 'Accepted, pending verification. Publish your corrections.json at /.well-known/corrections.json, then submit again: the registry only lists records it has verified live on the publisher domain. Nothing appears publicly until verification passes.'
        );
      } else {
        setSubmitState(`The registry rejected the record: ${data.error || 'unknown error'}`);
      }
    } catch {
      setSubmitState('Submission failed. Try again in a moment.');
    }
  }

  return (
    <div className="two-col">
      <div>
        <div className="grid-2" style={{ marginTop: 0, marginBottom: 26, border: 'none', background: 'none', gap: 18 }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Organization name</label>
            <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Harbor Point Clinic" />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Domain</label>
            <input type="text" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="harborpointclinic.com" />
          </div>
        </div>

        <div className="field">
          <label>What did the AI say? (the false or outdated claim)</label>
          <textarea
            rows={3}
            value={claim}
            onChange={(e) => setClaim(e.target.value)}
            placeholder="Harbor Point Clinic permanently closed in 2025"
          />
          <p className="hint">Quote it as closely as you can to how it appeared in the answer.</p>
        </div>

        <div className="grid-2" style={{ marginTop: 0, marginBottom: 0, border: 'none', background: 'none', gap: 18 }}>
          <div className="field">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <p className="hint">Only objectively verifiable categories are accepted. This is the spec's guardrail.</p>
          </div>
        </div>

        <div className="field">
          <label>
            The correction <span className={`char-count ${correction.length > 280 ? 'over' : ''}`}>{correction.length}/280</span>
          </label>
          <textarea
            rows={3}
            value={correction}
            onChange={(e) => setCorrection(e.target.value)}
            placeholder="Harbor Point Clinic is open. We moved to 410 Marina Way in March 2025 and see patients Monday through Saturday."
          />
          <p className="hint">Written to be quoted verbatim by an engine: present tense, dated facts, no rhetoric.</p>
        </div>

        <div className="field">
          <label>Evidence URLs (one per line)</label>
          <textarea rows={2} value={evidence} onChange={(e) => setEvidence(e.target.value)} placeholder="https://harborpointclinic.com/visit" />
          <p className="hint">At least one URL proving the correct fact. A correction you cannot evidence is a correction you cannot file.</p>
        </div>

        <div className="grid-2" style={{ marginTop: 0, border: 'none', background: 'none', gap: 18 }}>
          <div className="field">
            <label>Where was it observed?</label>
            <select value={engine} onChange={(e) => setEngine(e.target.value)}>
              {ENGINE_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Observed on</label>
            <input type="date" value={observedOn} onChange={(e) => setObservedOn(e.target.value)} />
          </div>
        </div>

        {claim && correction ? (
          <article className="notice" style={{ marginTop: 6 }}>
            <div className="notice-head">
              <span className="tag">Correction</span>
              <span className="rid">{record.id}</span>
            </div>
            <p className="notice-correction">{canonicalPhrasing(record)}</p>
            <div className="notice-dateline">
              <span className={record.status === 'false' ? 'st-false' : undefined}>{record.status}</span>
              <span>{record.category}</span>
              <span>effective {record.effective_date}</span>
            </div>
          </article>
        ) : null}
      </div>

      <div>
        <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap', borderBottom: '1px solid var(--hairline-dark)' }}>
          {(
            [
              ['json', 'corrections.json'],
              ['page', 'The page'],
              ['submit', 'Registry'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="btn"
              style={{
                border: 'none',
                borderBottom: tab === key ? '2px solid var(--accent)' : '2px solid transparent',
                background: 'none',
                color: tab === key ? 'var(--ink)' : 'var(--ink-faint)',
                padding: '10px 18px',
                fontSize: 13,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'json' ? (
          <div>
            <pre className="code" style={{ maxHeight: 480, overflow: 'auto' }}>{json}</pre>
            <div className="btn-row">
              <button className="btn primary" onClick={() => copy(json, 'json')}>
                {copied === 'json' ? 'Copied' : 'Copy corrections.json'}
              </button>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--ink-faint)', marginTop: 14 }}>
              Serve this at https://{file.publisher.domain}/.well-known/corrections.json
            </p>
          </div>
        ) : null}

        {tab === 'page' ? (
          <div>
            {ready ? (
              <>
                <pre className="code" style={{ maxHeight: 480, overflow: 'auto' }}>{html}</pre>
                <div className="btn-row">
                  <button className="btn primary" onClick={() => copy(html, 'html')}>
                    {copied === 'html' ? 'Copied' : 'Copy page HTML'}
                  </button>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--ink-faint)', marginTop: 14 }}>
                  Publish at https://{file.publisher.domain}/corrections. It leads with the correct fact, wraps the
                  false claim in data-nosnippet, and includes ClaimReview structured data (which Google is phasing
                  out of Search results). Style it to match your site; the structure is what matters.
                </p>
              </>
            ) : (
              <p style={{ color: 'var(--ink-soft)', marginTop: 28 }}>Complete the form to generate the page.</p>
            )}
          </div>
        ) : null}

        {tab === 'submit' ? (
          <div style={{ marginTop: 28 }}>
            <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
              Submitting adds your record to the public Corrections Registry, an open feed of corrections that
              organizations have filed about themselves. The registry validates your record again, then verifies it
              by fetching your live corrections.json. Registry data is public domain.
            </p>
            <div className="btn-row">
              <button className="btn primary" onClick={submitToRegistry} disabled={!ready}>
                Submit to the registry
              </button>
            </div>
            {!ready ? (
              <p style={{ fontSize: 13.5, color: 'var(--accent)', marginTop: 12 }}>
                Complete the form first. {errors.length > 0 ? `${errors.length} validation issue${errors.length > 1 ? 's' : ''} remain.` : ''}
              </p>
            ) : null}
            {submitState ? (
              <div className="verdict" style={{ background: 'var(--paper-raised)', border: '1px solid var(--hairline-dark)', color: 'var(--ink)' }}>
                {submitState}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
