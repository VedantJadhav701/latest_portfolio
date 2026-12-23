import PuneTime from '@/components/PuneTime';
import VisitorCount from '@/components/VisitorCount';
import { EMAIL, LINKS } from '@/lib/content';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <h2>Need a model that fits?</h2>
      <p>Tell me what it has to do and what it has to run on.</p>
      <a className="mail" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="foot-row">
        <div>
          <PuneTime />
          <VisitorCount />
        </div>
        <p className="links">
          <a href={LINKS.github}>GitHub</a>
          <a href={LINKS.huggingface}>Hugging Face</a>
          <a href={LINKS.linkedin}>LinkedIn</a>
          <a href={LINKS.x}>X</a>
          <a href={LINKS.instagram}>Instagram</a>
          <a href={LINKS.orcid}>ORCID</a>
        </p>
      </div>
    </footer>
  );
}
