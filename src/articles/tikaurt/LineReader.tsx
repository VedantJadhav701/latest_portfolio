'use client';

import { useEffect, useRef, useState } from 'react';

type Series = { name: string; c: 'ours' | 'llama'; p: [minute: number, writing: number, prompt: number][] };
type Chart = { left: number; right: number; max: number; panels: [top: number, bottom: number][]; series: Series[] };
type Reading = { minute: number; x: number; y: number; rows: { name: string; tone: string; text: string }[] };

/** Reads values off the line charts inside: point at one, or focus it and use the arrow keys. */
export default function LineReader({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState<Reading | null>(null);

  useEffect(() => {
    const off = new AbortController();
    const on = { signal: off.signal };

    for (const svg of root.current!.querySelectorAll<SVGSVGElement>('svg[data-series]')) {
      const chart: Chart = JSON.parse(svg.dataset.series!);
      const hair = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      hair.setAttribute('class', 'hair');
      svg.append(hair);
      off.signal.addEventListener('abort', () => hair.remove());
      svg.tabIndex = 0;
      let minute = chart.max / 2;

      const show = (at: number) => {
        minute = Math.max(0, Math.min(chart.max, at));
        const x = chart.left + (minute / chart.max) * (chart.right - chart.left);
        hair.setAttribute('d', chart.panels.map(([top, bottom]) => `M${x} ${top}V${bottom}`).join(''));
        const box = svg.getBoundingClientRect();
        const scale = box.width / svg.viewBox.baseVal.width;
        setReading({
          minute,
          x: Math.max(8, Math.min(box.left + x * scale + 14, document.documentElement.clientWidth - 250)),
          y: Math.max(76, box.top + chart.panels[0][1] * scale + 8),
          rows: chart.series.map((s) => {
            const near = s.p.reduce((a, b) => (Math.abs(b[0] - minute) < Math.abs(a[0] - minute) ? b : a));
            return { name: s.name, tone: s.c, text: `${near[1].toFixed(1)} writing, ${near[2].toFixed(1)} reading` };
          }),
        });
      };
      const hide = () => {
        hair.removeAttribute('d');
        setReading(null);
      };

      svg.addEventListener('pointermove', (e) => {
        const box = svg.getBoundingClientRect();
        const x = ((e.clientX - box.left) / box.width) * svg.viewBox.baseVal.width;
        show(((x - chart.left) / (chart.right - chart.left)) * chart.max);
      }, on);
      svg.addEventListener('pointerleave', hide, on);
      svg.addEventListener('blur', hide, on);
      svg.addEventListener('focus', () => svg.matches(':focus-visible') && show(minute), on);
      svg.addEventListener('keydown', (e) => {
        const step = { ArrowLeft: -0.5, ArrowRight: 0.5 }[e.key];
        if (step) {
          e.preventDefault();
          show(minute + step);
        } else if (e.key === 'Escape') hide();
      }, on);
      addEventListener('scroll', hide, { ...on, passive: true });
    }
    return () => off.abort();
  }, []);

  return (
    <div ref={root}>
      {children}
      {reading && (
        <div className="reading" role="status" style={{ left: reading.x, top: reading.y }}>
          <p>After {reading.minute.toFixed(1)} minutes, tokens per second</p>
          {reading.rows.map((r) => (
            <p key={r.name} className={`is-${r.tone}`}>
              <strong>{r.name}</strong> {r.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
