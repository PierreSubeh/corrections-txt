import type { Metadata } from 'next';
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/site';
import { Analytics } from '@vercel/analytics/next';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
  title: {
    default: 'corrections.txt · When AI Gets Your Business Wrong',
    template: '%s · corrections.txt',
  },
  description:
    'Free, independent guides and tools for business owners when Google AI Overviews, Gemini, ChatGPT, Copilot or Maps get their business wrong, plus CORRECTIONS/1.0, an open standard for publishing a correction.',
  openGraph: {
    title: 'corrections.txt · When AI Gets Your Business Wrong',
    description:
      'What actually works when an AI answer is wrong about your business: fix the source, report with evidence, check again. Free guides and tools.',
    url: SITE_URL,
    siteName: 'corrections.txt',
    type: 'website',
  },
};


const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'corrections.txt',
      url: SITE_URL,
      description: 'Free guides and tools for businesses when AI answers get their facts wrong, and the Public Corrections Protocol: an open standard for publishing a machine readable correction.',
      publisher: { '@id': 'https://firstpartytruth.vercel.app/#org' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://firstpartytruth.vercel.app/#org',
      name: 'First Party Truth',
      url: 'https://firstpartytruth.vercel.app',
      founder: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const edition = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="masthead">
          <div className="wrap">
            <div className="microbar">
              <span>The Public Corrections Protocol · CORRECTIONS/1.0</span>
              <span className="edition">{edition}</span>
            </div>
            <div className="nameplate">
              <a href="/">
                corrections<span>.txt</span>
              </a>
            </div>
            <div className="double-rule" aria-hidden="true" />
            <nav className="masthead-nav">
              <a href="/fix">Fix it</a>
              <a href="/report">Report guides</a>
              <a href="/tools">Tools</a>
              <a href="/spec">Spec</a>
              <a href="/validator">Validator</a>
              <a href="/wizard">Wizard</a>
              <a href="/registry">Registry</a>
              <a href="/about">About</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="wrap">
            <div className="foot-rule" aria-hidden="true" />
            <div className="cols">
              <div>
                <h4>corrections.txt</h4>
                <p className="about-blurb">
                  Free, independent guides for when AI answers get a business wrong, and the Public Corrections
                  Protocol, an open standard for publishing a correction. Not affiliated with Google, OpenAI,
                  Microsoft, Apple or Perplexity.
                </p>
              </div>
              <div>
                <h4>Fix it</h4>
                <a href="/fix">Fix desk</a>
                <a href="/fix/ai-overview-wrong-information">AI Overview is wrong</a>
                <a href="/fix/how-to-remove-ai-overview">Remove AI Overviews</a>
                <a href="/fix/wrong-business-hours-address-phone">Hours, address or phone wrong</a>
                <a href="/report">Report guides</a>
                <a href="/tools">Free tools</a>
                <a href="/examples">Real examples</a>
                <a href="/guides/ai-reputation-management">AI reputation management</a>
              </div>
              <div>
                <h4>Standard</h4>
                <a href="/spec">CORRECTIONS/1.0 specification</a>
                <a href="/schema.json">JSON Schema</a>
                <a href="/validator">Validator</a>
                <a href="/wizard">Correction wizard</a>
              </div>
              <div>
                <h4>Registry</h4>
                <a href="/registry">Public registry</a>
                <a href="/api/registry.json">Registry JSON feed</a>
                <a href="/feed.xml">Registry RSS</a>
                <a href="/corrections">Our own corrections page</a>
                <a href="/.well-known/corrections.json">Our own corrections.json</a>
              </div>
            </div>
            <div className="made">
              corrections.txt is an open standard, published for anyone to implement without permission or fee.
              Invented by <a href="https://www.pierresubeh.com">Pierre Subeh</a>. A <a href="https://firstpartytruth.vercel.app">First Party Truth</a> standard, alongside <a href="https://offerstxt.vercel.app">offers.txt</a> and <a href="https://darkshare-ooc.vercel.app">Dark Share</a>. Registry data is public domain. The code is open source under the MIT license: <a href="https://github.com/PierreSubeh/corrections-txt">view it on GitHub</a>.
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
