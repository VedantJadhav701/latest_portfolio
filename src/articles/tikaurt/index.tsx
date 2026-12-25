import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Film from '@/components/Film';
import LineReader from './LineReader';

const REPO = 'https://github.com/VedantJadhav701/TikauRT';

// Written by scripts/import-tikaurt.mjs from the report in the TikauRT repository.
const report = readFileSync(join(process.cwd(), 'src/articles/tikaurt/report.html'), 'utf8');

const TILES = [
  { value: '32 MB', text: 'private memory, against 913 MB with llama.cpp', note: 'Llama 3.2 1B, 20-minute test', tone: 'rose' },
  { value: '100 of 100', text: 'answers finished with the right text', note: 'After 120 kills of the app', tone: 'indigo' },
  { value: '0.04 s', text: 'to bring back a long chat, instead of 29.5 s', note: '1,176 tokens, Llama 3.2 1B', tone: 'leaf' },
  { value: '2.4×', text: 'llama.cpp’s speed at reading prompts', note: 'Gemma 3 1B and Qwen 2.5 0.5B only', tone: 'gold' },
];

export default function TikauRT() {
  return (
    <>
      <div className="report-intro">
        <div>
          <p>
            TikauRT runs AI language models on an ordinary Android phone, without internet. I wrote the engine from
            scratch in C++, without outside libraries. Its name comes from the Hindi word <em>tikau</em>, durable, and
            that is the aim: a chat that keeps going when the phone is hot, busy or short of memory.
          </p>
          <p>
            On my test phone, a mid-range Moto G54, it <strong>writes as fast as llama.cpp</strong>, the best-known
            engine of this kind, while using <strong>11 to 28 times less private memory</strong>. In 100 stress runs over
            two nights the app was killed 120 times, and <strong>no answer was lost</strong>.
          </p>
          <p className="links">
            <a href={REPO}>Code on GitHub</a>
            <a href={`${REPO}/releases/tag/app-v0.1.0`}>Download the Android app</a>
            <a href={`${REPO}/blob/main/docs/FIRST_APP.md`}>Use it in your own app</a>
          </p>
        </div>
        <figure className="report-demo">
          <Film
            silent
            src="/video/tikaurt-demo.mp4"
            poster="/video/tikaurt-poster.webp"
            width={400}
            height={856}
            label="The TikauRT app writes an answer, is killed in the middle, is opened again, and the answer goes on"
          />
          <figcaption>The gold knot marks where the app was killed and the answer went on. Real speed, waiting cut out.</figcaption>
        </figure>
      </div>

      <ul className="tiles">
        {TILES.map((t) => (
          <li key={t.value} className={`tile tile-${t.tone}`}>
            <strong>{t.value}</strong>
            <span>{t.text}</span>
            <small>{t.note}</small>
          </li>
        ))}
      </ul>
      <p className="report-note">
        <em>Private memory</em> is memory Android cannot take back without closing the app. The model file itself (about
        800 MB) also sits in memory with both engines, but Android can drop it and read it again.
      </p>

      <LineReader>
        <div className="report" dangerouslySetInnerHTML={{ __html: report }} />
      </LineReader>
    </>
  );
}
