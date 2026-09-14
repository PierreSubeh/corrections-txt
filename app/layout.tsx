import type { Metadata } from 'next';
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/site';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
  title: {
    default: 'corrections.txt · The Public Corrections Protocol',
    template: '%s · corrections.txt',
  },
  description:
    'The open standard that gives every organization a formal, machine readable corrections desk for the AI mediated web. Publish the false claim, the correction, and the evidence, where engines and agents can read it.',
  openGraph: {
    title: 'corrections.txt · The Public Corrections Protocol',
    description:
      'Newspapers have run corrections desks for two centuries. The AI answering questions about your organization has none. CORRECTIONS/1.0 fixes that.',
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
      description: 'The Public Corrections Protocol: an open standard giving every organization a machine readable corrections desk for false claims made about it by AI systems.',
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
                  The Public Corrections Protocol. An open standard that gives every organization a standing,
                  machine readable corrections desk for the AI mediated web. Free forever. No permission required.
                </p>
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
                <a href="/.well-known/corrections.json">Our own corrections.json</a>
              </div>
            </div>
            <div className="made">
              corrections.txt is an open standard, published for anyone to implement without permission or fee.
              Invented by <a href="https://www.pierresubeh.com">Pierre Subeh</a>. A <a href="https://firstpartytruth.vercel.app">First Party Truth</a> standard, alongside <a href="https://offerstxt.vercel.app">offers.txt</a> and <a href="https://darkshare-ooc.vercel.app">Dark Share</a>. Registry data is public domain.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
