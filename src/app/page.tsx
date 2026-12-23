import Image from 'next/image';
import ArticleCards from '@/components/ArticleCards';
import Photos from '@/components/Photos';
import QuantisedName from '@/components/QuantisedName';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import Work from '@/components/Work';
import { AWARDS, EXPERIENCE, LINKS, PAPERS, SKILLS } from '@/lib/content';

export default function Home() {
  return (
    <>
      <SiteHeader home />

      <main id="main">
        <QuantisedName>
          <p className="hero-role">I’m an AI engineer, building in AI infra, post-training, and custom models.</p>
          <p>I train language models, then make them small enough to run on a phone, a laptop or a single GPU.</p>
        </QuantisedName>

        <section className="about" aria-label="About">
          <div className="portrait">
            <Image src="/photos/vedant.webp" alt="Vedant Jadhav, smiling, in a black T-shirt" width={700} height={1200} sizes="(max-width: 800px) 70vw, 34vw" />
          </div>
          <div className="about-copy">
            <p>
              I’m based in Pune, in the final year of a B.Tech in AI and ML. From June to December 2026 I was an AI engineer
              intern at Tech Mahindra’s Makers Lab, on the core team for Indus Terra, a 30-billion-parameter multilingual
              model for education.
            </p>
            <p>
              Most of what I build on my own works offline: Android assistants, a desktop agent, and a tool that tells
              you which models your GPU can hold. I write papers about small models too.
            </p>
            <p>I’m open to AI engineering roles and research collaborations.</p>
            <p className="links">
              <a href={LINKS.github}>GitHub</a>
              <a href={LINKS.huggingface}>Hugging Face</a>
              <a href={LINKS.linkedin}>LinkedIn</a>
              <a href={LINKS.x}>X</a>
              <a href={LINKS.instagram}>Instagram</a>
            </p>
          </div>
        </section>

        <Work />

        <section id="writing" className="block">
          <h2>Writing</h2>
          <ArticleCards />
        </section>

        <section id="research" className="block row">
          <h2>Research</h2>
          <ul className="papers">
            {PAPERS.map((p) => (
              <li key={p.title}>
                <h3>{p.href && !p.linkLabel ? <a href={p.href}>{p.title}</a> : p.title}</h3>
                <p>{p.note}</p>
                {p.linkLabel && (
                  <p className="links">
                    <a href={p.href}>{p.linkLabel}</a>
                  </p>
                )}
              </li>
            ))}
            <li className="links">
              <a href={LINKS.orcid}>All papers on ORCID</a>
            </li>
          </ul>
        </section>

        <section id="experience" className="block row">
          <h2>Experience</h2>
          <div className="jobs">
            {EXPERIENCE.map((job) => (
              <article key={job.org}>
                <header>
                  <h3>{job.org}</h3>
                  <p>{job.role}</p>
                  <p>{job.period}</p>
                </header>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="block row">
          <h2>Tools I use</h2>
          <dl className="skills">
            {SKILLS.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="awards" className="block row">
          <h2>Awards</h2>
          <div>
            <ul className="awards">
              {AWARDS.map((a) => (
                <li key={a.event}>
                  <strong>{a.place}</strong>
                  <span>{a.event}</span>
                </li>
              ))}
            </ul>
            <Photos />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
