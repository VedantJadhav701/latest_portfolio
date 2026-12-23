import type { Metadata, Viewport } from 'next';
import { Anek_Latin } from 'next/font/google';
import { LINKS, SITE_URL } from '@/lib/content';
import './globals.css';

const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek' });

const title = 'Vedant Jadhav, AI engineer';
const description =
  'AI engineer building in AI infra, post-training, and custom models. I train language models, then make them small enough to run on a phone, a laptop or a single GPU.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: 'Vedant Jadhav', title, description },
  twitter: { card: 'summary_large_image', creator: '@vedant__701', title, description },
};

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vedant Sanjay Jadhav',
  alternateName: 'Vedant Jadhav',
  url: SITE_URL,
  jobTitle: 'AI Engineer',
  worksFor: { '@type': 'Organization', name: 'Tech Mahindra' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Pimpri Chinchwad University' },
  sameAs: Object.values(LINKS),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
