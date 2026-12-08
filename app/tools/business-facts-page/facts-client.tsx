'use client';

import { useMemo, useState } from 'react';
import CopyButton from '@/app/_components/copy-button';
import {
  BUSINESS_TYPES,
  buildFactsHtml,
  buildJsonLdScript,
  buildPlainText,
  defaultHours,
  lines,
  type DayHours,
  type FactsInput,
} from '@/lib/business-facts';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

type Tab = 'html' | 'jsonld' | 'text';

export default function FactsClient() {
  const [type, setType] = useState('LocalBusiness');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [street, setStreet] = useState('');
  const [locality, setLocality] = useState('');
  const [region, setRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [foundingDate, setFoundingDate] = useState('');
  const [showHours, setShowHours] = useState(true);
  const [hours, setHours] = useState<DayHours[]>(defaultHours());
  const [sameAsRaw, setSameAsRaw] = useState('');
  const [offersRaw, setOffersRaw] = useState('');
  const [notOfferedRaw, setNotOfferedRaw] = useState('');
  const [naName, setNaName] = useState('');
  const [naPlace, setNaPlace] = useState('');
  const [tab, setTab] = useState<Tab>('html');

  const input: FactsInput = useMemo(
    () => ({
      type,
      name,
      url,
      description,
      street,
      locality,
      region,
      postalCode,
      country,
      phone,
      email,
      foundingDate,
      hours,
      showHours,
      sameAs: lines(sameAsRaw),
      offers: lines(offersRaw),
      notOffered: lines(notOfferedRaw),
      notAffiliatedName: naName,
      notAffiliatedPlace: naPlace,
    }),
    [type, name, url, description, street, locality, region, postalCode, country, phone, email, foundingDate, hours, showHours, sameAsRaw, offersRaw, notOfferedRaw, naName, naPlace]
  );

  const today = todayIso();
  const html = useMemo(() => buildFactsHtml(input, today), [input, today]);
  const jsonld = useMemo(() => buildJsonLdScript(input), [input]);
  const text = useMemo(() => buildPlainText(input, today), [input, today]);
  const output = tab === 'html' ? html : tab === 'jsonld' ? jsonld : text;

  function setDay(i: number, patch: Partial<DayHours>) {
    setHours((cur) => cur.map((h, j) => (j === i ? { ...h, ...patch } : h)));
  }

  return (
    <div className="tool-layout">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Business facts">
        <div className="field-row">
          <div className="field">
            <label htmlFor="bf-name">Business name</label>
            <input id="bf-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Harbor Point Clinic" />
          </div>
          <div className="field">
            <label htmlFor="bf-type">Type</label>
            <select id="bf-type" value={type} onChange={(e) => setType(e.target.value)}>
              {BUSINESS_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="bf-url">Website address</label>
          <input id="bf-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://harborpointclinic.com" />
        </div>
        <div className="field">
          <label htmlFor="bf-desc">What you do, in one or two sentences</label>
          <textarea id="bf-desc" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A family medical clinic in Harbor Point offering general practice and pediatric care." />
        </div>

        <div className="field">
          <label htmlFor="bf-street">Street address</label>
          <input id="bf-street" type="text" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="410 Marina Way" />
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="bf-city">Town or city</label>
            <input id="bf-city" type="text" value={locality} onChange={(e) => setLocality(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="bf-region">State or region</label>
            <input id="bf-region" type="text" value={region} onChange={(e) => setRegion(e.target.value)} />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="bf-postal">Postal code</label>
            <input id="bf-postal" type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="bf-country">Country</label>
            <input id="bf-country" type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="US" />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="bf-phone">Phone</label>
            <input id="bf-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 010 0199" />
          </div>
          <div className="field">
            <label htmlFor="bf-email">Email (optional)</label>
            <input id="bf-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="bf-founded">Founded (year, or YYYY-MM-DD)</label>
          <input id="bf-founded" type="text" value={foundingDate} onChange={(e) => setFoundingDate(e.target.value)} placeholder="2011" />
        </div>

        <div className="field">
          <div className="checks" style={{ marginBottom: 10 }}>
            <label>
              <input type="checkbox" checked={showHours} onChange={(e) => setShowHours(e.target.checked)} /> Include opening hours
            </label>
          </div>
          {showHours ? (
            <div className="hours-grid">
              {hours.map((h, i) => (
                <div key={h.day} style={{ display: 'contents' }}>
                  <span className="day">{h.day.slice(0, 3)}</span>
                  <input type="time" aria-label={`${h.day} opens`} value={h.opens} disabled={h.closed} onChange={(e) => setDay(i, { opens: e.target.value })} />
                  <input type="time" aria-label={`${h.day} closes`} value={h.closes} disabled={h.closed} onChange={(e) => setDay(i, { closes: e.target.value })} />
                  <label>
                    <input type="checkbox" checked={h.closed} onChange={(e) => setDay(i, { closed: e.target.checked })} /> Closed
                  </label>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="bf-sameas">Official profiles (one link per line)</label>
          <textarea id="bf-sameas" rows={3} value={sameAsRaw} onChange={(e) => setSameAsRaw(e.target.value)} placeholder={'https://www.facebook.com/yourpage\nhttps://www.linkedin.com/company/yourcompany'} />
          <p className="hint">Only profiles you control. These become sameAs links that tie them to your website.</p>
        </div>
        <div className="field">
          <label htmlFor="bf-offers">What you offer (one per line, optional)</label>
          <textarea id="bf-offers" rows={3} value={offersRaw} onChange={(e) => setOffersRaw(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="bf-notoffered">What you do not offer (one per line, optional)</label>
          <textarea id="bf-notoffered" rows={2} value={notOfferedRaw} onChange={(e) => setNotOfferedRaw(e.target.value)} />
          <p className="hint">Useful when an AI answer lists a service you do not provide.</p>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="bf-na">Not affiliated with (optional)</label>
            <input id="bf-na" type="text" value={naName} onChange={(e) => setNaName(e.target.value)} placeholder="Harbour Point Medical Group" />
          </div>
          <div className="field">
            <label htmlFor="bf-na-place">Their town (optional)</label>
            <input id="bf-na-place" type="text" value={naPlace} onChange={(e) => setNaPlace(e.target.value)} />
          </div>
        </div>
        <p className="hint" style={{ fontSize: 13, color: 'var(--ink-faint)' }}>
          Everything is generated in your browser. Nothing is sent or stored.
        </p>
      </form>

      <div className="tool-panel">
        <div className="tool-tabs" role="tablist" aria-label="Outputs">
          {(
            [
              ['html', 'Full block'],
              ['jsonld', 'Schema only'],
              ['text', 'Plain text'],
            ] as const
          ).map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="copyblock">
          <div className="copyblock-head">
            <span>{tab === 'html' ? 'Paste into an HTML or code block' : tab === 'jsonld' ? 'Paste into a structured data or header field' : 'Paste into ordinary text blocks'}</span>
            <CopyButton text={output} />
          </div>
          <pre className="code nowrap">{output}</pre>
          <p className="copyblock-note">
            {tab === 'html'
              ? 'The visible facts section and its matching schema markup, together.'
              : tab === 'jsonld'
                ? 'For builders that take structured data separately, such as Wix. Keep the same facts visible on the page.'
                : 'For builders where you type text instead of pasting code.'}
          </p>
        </div>
      </div>
    </div>
  );
}
