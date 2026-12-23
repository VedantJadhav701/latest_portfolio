import type { Metadata } from 'next';
import ArticleCards from '@/components/ArticleCards';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

const title = 'Writing by Vedant Jadhav';
const description = 'Notes on training, shrinking and measuring small models.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/writing' },
  openGraph: { type: 'website', url: '/writing', title, description, images: ['/opengraph-image.png'] },
};

export default function WritingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="block">
        <h1 className="page-title">Writing</h1>
        <p className="page-lede">{description}</p>
        <ArticleCards heading="h2" />
      </main>
      <SiteFooter />
    </>
  );
}
