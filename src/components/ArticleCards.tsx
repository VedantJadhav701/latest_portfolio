import Link from 'next/link';
import { ARTICLES } from '@/articles';

export default function ArticleCards({ heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  const Heading = heading;
  return (
    <ul className="cards">
      {ARTICLES.map((a) => (
        <li key={a.slug}>
          <Link href={`/writing/${a.slug}`}>
            <div className={`cover cover-${a.cover.tone}`} aria-hidden="true">
              <span>{a.cover.from}</span>
              <span>{a.cover.to}</span>
            </div>
            <Heading>{a.title}</Heading>
          </Link>
          <p>{a.summary}</p>
          <p className="meta">
            <time dateTime={a.date}>{a.dateLabel}</time>, {a.minutes} min read
          </p>
        </li>
      ))}
    </ul>
  );
}
