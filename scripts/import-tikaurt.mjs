// Turns the TikauRT report (docs/TikauRT.html in the TikauRT repository) into the
// body of the article at /writing/tikaurt.
//   node scripts/import-tikaurt.mjs [path or URL of TikauRT.html]
// Simple charts become HTML bars that reflow on phones. Diagrams stay SVG and are
// styled by globals.css. The introduction is written by hand in src/articles/tikaurt.
import { readFile, writeFile } from 'node:fs/promises';

const REPO = 'https://github.com/VedantJadhav701/TikauRT';
const source = process.argv[2] ?? 'https://raw.githubusercontent.com/VedantJadhav701/TikauRT/main/docs/TikauRT.html';
const page = source.startsWith('http') ? await (await fetch(source)).text() : await readFile(source, 'utf8');

const must = (value, what) => {
  if (!value) throw new Error(`The report has changed: could not find ${what}`);
  return value;
};
const swap = (text, from, to) => {
  must(text.includes(from), JSON.stringify(from));
  return text.replaceAll(from, to);
};

const label = (main, small) => `<span class="chart-label">${main}${small ? ` <small>${small}</small>` : ''}</span>`;
const tone = (color) => (color === 'llama' ? ' is-llama' : color === 'rest' ? ' is-rest' : '');

function bars(svg) {
  const marks = [...svg.matchAll(/<g class="mark"[^>]*data-v="([^"]+)" data-l="([^"]+)"><rect[^>]*? width="([\d.]+)"[\s\S]*?fill="var\(--(\w+)\)"/g)];
  const names = [...svg.matchAll(/text-anchor="end">([^<]+)<\/text><text[^>]*class="s" text-anchor="end">([^<]+)</g)];
  const widest = Math.max(...marks.map((m) => +m[3]));
  const rows = marks.map(([, value, name, width, color], i) => {
    const text = names.length === marks.length
      ? label(names[i][1], names[i][2])
      : label(name.replace(/ with it$/, ' with the CPU governor').replace(/ model (?=\S+$)/, ' model, '));
    return `<li>${text}<span class="chart-track"><span class="chart-bar${tone(color)}" style="width:${((width / widest) * 100).toFixed(1)}%"></span></span><span class="chart-value">${value}</span></li>`;
  });
  return `<div class="chart chart-stacked"><ul>${rows.join('')}</ul></div>`;
}

function ranges(svg) {
  const [low, high] = [50, 300];
  const at = (percent) => ((percent - low) / (high - low)) * 100;
  const panels = { 'Reading the prompt': [], Writing: [] };
  for (const [, value, name] of svg.matchAll(/data-v="([^"]+)" data-l="([^"]+)"/g)) {
    const [, model, format, what] = must(name.match(/^(.+) (Q\w+), (.+)$/), `a model name in ${name}`);
    const [from, to = from] = value.replace('%', '').split('–').map(Number);
    panels[what === 'writing' ? 'Writing' : 'Reading the prompt'].push(
      `<li>${label(model, format)}<span class="chart-track chart-range" style="--ref:${at(100)}%"><span class="chart-bar" style="left:${at(from).toFixed(1)}%;--w:${(at(to) - at(from)).toFixed(1)}%"></span></span><span class="chart-value">${value}</span></li>`,
    );
  }
  const panel = ([title, rows]) => `<div class="chart chart-stacked"><p class="chart-title">${title}</p><ul>${rows.join('')}</ul></div>`;
  return `<div class="chart-pair">${Object.entries(panels).map(panel).join('')}</div><p class="chart-note">Lowest to highest of the back-to-back runs. The line is llama.cpp, 100%. Right of it, TikauRT is faster.</p>`;
}

let body = must(page.match(/<main>([\s\S]*)<\/main>/), 'the main part')[1];

body = body
  .replace(/<section id="([\w-]+)" tabindex="-1"><h2>/g, '<h2 id="$1" tabindex="-1">')
  .replace(/<\/section>/g, '')
  .replace(/<div class="scroll">(<svg[\s\S]*?<\/svg>)<\/div>/g, (_, svg) => {
    if (svg.includes('aria-label="Speed compared with llama.cpp')) return ranges(svg);
    if (svg.includes('class="mark"')) return bars(svg);
    return `<div class="diagram-scroll" tabindex="0" role="region" aria-label="Diagram">${svg}</div>`;
  })
  .replace(/class="viz"/g, 'class="diagram"')
  .replace(/class="grid"/g, 'class="gridline"')
  .replace(/class="box"/g, 'class="part"')
  .replace(/class="table"/g, 'class="report-table"')
  .replace(/href="\.\.\/bench\/results\/"/g, `href="${REPO}/tree/main/bench/results"`)
  .replace(/href="\.\.\//g, `href="${REPO}/blob/main/`);

// The library is out, so the diagram should not call it planned.
body = swap(
  body,
  'a test app today; a ready-made Android library is planned (Phase 4)',
  'the TikauRT app, or your own app with the Android library',
);
body = body.replace(
  /<p>TikauRT is made by [\s\S]*?(As of [^.]+\.)[\s\S]*?<\/p>/,
  `<p>$1 The same report, with the raw data beside it, is <a href="${REPO}/blob/main/docs/TikauRT.md">in the repository</a>.</p>`,
);

// The site speaks as one person. Only visible text and table labels change.
const mine = { we: 'I', our: 'my', ours: 'mine', us: 'me' };
body = body
  .replace(/(>[^<]+)/g, (text) =>
    text.replace(/\b(we|our|ours|us)\b/gi, (word) => {
      const to = mine[word.toLowerCase()];
      return /^[A-Z]/.test(word) ? to[0].toUpperCase() + to.slice(1) : to;
    }),
  )
  .replaceAll('What we ', 'What I ');

must(!/make_overview|\.\.\/|<section|class="(viz|table|scroll|mark)"/.test(body), 'a clean result');
await writeFile(new URL('../src/articles/tikaurt/report.html', import.meta.url), body.trim() + '\n');

const words = body.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').split(/\s+/).length;
console.log(`${words} words, sections: ${[...body.matchAll(/<h2 id="([\w-]+)"/g)].map((m) => m[1]).join(', ')}`);
