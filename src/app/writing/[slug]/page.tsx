import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES } from '@/articles';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { SITE_URL } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  const url = `/writing/${a.slug}`;
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: a.title,
      description: a.summary,
      publishedTime: a.date,
      authors: [SITE_URL],
      images: ['/opengraph-image.png'],
    },
    twitter: { card: 'summary_large_image', title: a.title, description: a.summary },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();

  const contents = (
    <ol>
      {a.contents.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`}>{label}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <SiteHeader />
      <main id="main" className={a.wide ? 'article article-wide' : 'article'}>
        <nav className="toc" aria-label="Contents">
          {contents}
        </nav>
        <article>
          <p className="meta">
            <time dateTime={a.date}>{a.dateLabel}</time>, {a.minutes} min read
          </p>
          <h1>{a.title}</h1>
          <p className="standfirst">{a.summary}</p>
          <details className="toc-small">
            <summary>Contents</summary>
            {contents}
          </details>
          <div className="prose">
            <a.Body />
          </div>
          <p className="links">
            <Link href="/writing">More writing</Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
