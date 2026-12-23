import Link from 'next/link';
import { EMAIL, NAV, RESUME } from '@/lib/content';

export default function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <nav aria-label="Main">
          {!home && (
            <Link className="top-home" href="/">
              Vedant Jadhav
            </Link>
          )}
          {NAV.map((n) => (
            <Link key={n.href} className="top-section" href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="top-actions">
          <a href={RESUME}>Resume</a>
          <a className="button" href={`mailto:${EMAIL}`}>
            Email me
          </a>
        </div>
      </header>
    </>
  );
}
