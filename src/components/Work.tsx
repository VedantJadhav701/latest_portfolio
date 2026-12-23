import Image from 'next/image';
import Link from 'next/link';
import { CROPS, ENGINE_MEMORY, ENGINE_SPEED, IN_DEVELOPMENT, MORE_WORK, PHONE_RUNS, SPARK_LAYERS } from '@/lib/content';

function Bars({ rows }: { rows: { model: string; size?: string; value: number; label: string }[] }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="bars">
      {rows.map((r) => (
        <li key={r.model}>
          <span className="bars-label">
            {r.model} {r.size && <small>{r.size}</small>}
          </span>
          <span className="bars-track">
            <span className="bars-fill" style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
          <span className="bars-value">{r.label}</span>
        </li>
      ))}
    </ul>
  );
}

function PhoneChart() {
  return (
    <div className="viz viz-gold">
      <p className="viz-title">Tokens per second on a Moto G54, offline</p>
      <Bars rows={PHONE_RUNS} />
    </div>
  );
}

function EngineChart() {
  return (
    <div className="viz viz-rose">
      <p className="viz-title">Private memory, Qwen2.5 1.5B on a Moto G54</p>
      <Bars rows={ENGINE_MEMORY} />
      <p className="viz-title">Writing speed, tokens per second</p>
      <Bars rows={ENGINE_SPEED} />
    </div>
  );
}

function CropGrid() {
  return (
    <div className="viz viz-leaf">
      <p className="viz-title">103 classes it can tell apart, by crop</p>
      <ul className="crops">
        {CROPS.map(([crop, n]) => (
          <li key={crop}>
            <span>{crop}</span>
            <span className="cells" role="img" aria-label={`${n} classes`}>
              {Array.from({ length: n }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LayerStack() {
  return (
    <div className="viz viz-indigo">
      <p className="viz-title">The 12 layers, in order</p>
      <div className="layers" role="img" aria-label="Layers 1 and 7 are attention. The other ten are Mamba-2.">
        {SPARK_LAYERS.map((type, i) => (
          <span key={i} className={type} />
        ))}
      </div>
      <p className="layers-key">
        <span>
          <i className="key attention" /> Grouped-query attention
        </span>
        <span>
          <i className="key mamba" /> Mamba-2
        </span>
      </p>
    </div>
  );
}

function Project(props: { name: string; text: string; media: React.ReactNode; links: [string, string][]; wide?: boolean }) {
  return (
    <article className={props.wide ? 'project project-wide' : 'project'}>
      {props.media}
      <div className="project-copy">
        <h3>{props.name}</h3>
        <div>
          <p>{props.text}</p>
          <p className="links">
            {props.links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="block">
      <h2>Selected work</h2>
      <div className="projects">
        <Project
          wide
          name="Vedahi"
          text="An AI tutor we built at DPULSE AI for students in Classes 6 to 12. Ask a maths or science question in English or 10 Indian languages, and it answers step by step in your own script. Vedahi-4B, the model behind it, scored 82.0% on GSM8K-Indic maths word problems."
          links={[
            ['Try Vedahi', 'https://vedahi.dpulsai.com'],
          ]}
          media={
            <video
              className="film"
              controls
              playsInline
              preload="none"
              width={1280}
              height={720}
              poster="/video/vedahi-poster.webp"
              aria-label="Vedahi launch film, 1 minute"
              {...{ loading: 'lazy' }}
            >
              <source src="/video/vedahi-launch.mp4" type="video/mp4" />
            </video>
          }
        />
        <Project
          name="AMD LLM Lab"
          text="Tells you whether a language model fits your GPU, and how fast it should run, before you download it. Backed by 57 runs I measured on an AMD MI300X, from 0.5B to 32B parameters."
          links={[
            ['Open the site', 'https://amd-llm-lab.vercel.app'],
            ['Code', 'https://github.com/VedantJadhav701/AMD_LLM_LAB'],
            ['What I learned', '/writing/57-llm-runs-on-an-mi300x'],
          ]}
          media={
            <div className="shot shot-magenta">
              <Image src="/work/amd-llm-lab.webp" alt="AMD LLM Lab ranking models by how well they run on a laptop" width={1601} height={997} sizes="(max-width: 800px) 92vw, 46vw" />
            </div>
          }
        />
        <Project
          name="Edge AI"
          text="An Android app that runs language models fully offline with llama.cpp, and shows speed and time to first token as it answers."
          links={[['Code', 'https://github.com/VedantJadhav701/Edge-AI']]}
          media={<PhoneChart />}
        />
        <Project
          name="SparkAI"
          text="A 50-million-parameter language model I designed and trained from scratch on a single GPU, from data preparation to instruction tuning."
          links={[['Model', 'https://huggingface.co/vedantjadhav701/SparkAI-50M-Instruct']]}
          media={<LayerStack />}
        />
        <Project
          name="AgriEdge AI"
          text="Photograph a leaf and it names the disease, then explains what to do, with no signal needed. 92.5% top-1 accuracy, in under 600 MB of RAM."
          links={[
            ['Code', 'https://github.com/VedantJadhav701/AgriEdge-AI'],
            ['How I trained it', '/writing/better-labels-beat-a-bigger-model'],
          ]}
          media={<CropGrid />}
        />
        <Project
          name="OpenDot-Local"
          text="A desktop agent for Windows and macOS that runs on your own models through Ollama, works in a sandbox and asks before it acts."
          links={[
            ['Open the site', 'https://opendot-local.vercel.app'],
            ['Code', 'https://github.com/VedantJadhav701/opendot-local'],
          ]}
          media={
            <div className="shot shot-peacock">
              <Image src="/work/opendot-local.webp" alt="OpenDot-Local asking what its agent should do" width={1200} height={700} sizes="(max-width: 800px) 92vw, 46vw" />
            </div>
          }
        />
        <Project
          name="AutoStack AI"
          text="Learns from a spreadsheet of past loans or customers, warns you about columns that leak the answer, and finds the cut-off that earns the most. The trained model comes with an API and explains each prediction."
          links={[
            ['Open the site', 'https://autostack-ai.vercel.app'],
            ['Code', 'https://github.com/VedantJadhav701/Autonomous_ML_Builder'],
          ]}
          media={
            <div className="shot shot-gold">
              <Image src="/work/autostack.webp" alt="AutoStack showing where to set the cut-off for loan approvals" width={1600} height={818} sizes="(max-width: 800px) 92vw, 46vw" />
            </div>
          }
        />
      </div>

      <h3 className="more-title">In development</h3>
      <div className="projects">
        <Project
          wide
          name="Mobile inference engine"
          text="A C++ engine I’m writing to run small language models offline on budget Android phones. It writes as fast as llama.cpp on its default settings, with about a tenth of the private memory, the kind that gets apps killed when a phone runs low. Reading a long prompt is still about 11% slower."
          links={[
            ['Code', 'https://github.com/VedantJadhav701/Mobile-inference-engine'],
            ['Full results', 'https://github.com/VedantJadhav701/Mobile-inference-engine/blob/HEAD/bench/results/2026-12-15_phase2_qwen1.5b_q4_0.md'],
            ['How it works', '/writing/a-phone-llm-engine-with-a-tenth-of-the-memory'],
          ]}
          media={<EngineChart />}
        />
      </div>
      <ul className="more more-after">
        {IN_DEVELOPMENT.map((w) => (
          <li key={w.name}>
            <a href={w.href}>{w.name}</a>
            <span>{w.text}</span>
          </li>
        ))}
      </ul>

      <h3 className="more-title">More work</h3>
      <ul className="more">
        {MORE_WORK.map((w) => (
          <li key={w.name}>
            <a href={w.href}>{w.name}</a>
            <span>{w.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
