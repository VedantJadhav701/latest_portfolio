'use client';

import { useEffect, useRef, useState } from 'react';
import { PRECISIONS } from '@/lib/content';

type Bits = (typeof PRECISIONS)[number]['bits'];

export default function QuantisedName({ children }: { children: React.ReactNode }) {
  const [bits, setBits] = useState<Bits>(16);
  const touched = useRef(false);

  // One short sequence on load: the name settles from 16 bits to 4.
  useEffect(() => {
    PRECISIONS.forEach((p) => {
      new Image().src = `/field/${p.bits}.png`;
    });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const steps: [Bits, number][] = still ? [[4, 0]] : [[8, 700], [4, 1200]];
    const timers = steps.map(([b, ms]) =>
      setTimeout(() => {
        if (!touched.current) setBits(b);
      }, ms),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const note = PRECISIONS.find((p) => p.bits === bits)!.note;

  return (
    <section className="hero" aria-label="Introduction">
      <h1 className="name" data-bits={bits}>
        <span>Vedant</span> <span>Jadhav</span>
      </h1>
      <div className="hero-foot">
        <div className="hero-lede">{children}</div>
        <fieldset className="bits">
          <legend>Quantise my name</legend>
          <div className="bits-row">
            {PRECISIONS.map((p) => (
              <label key={p.bits}>
                <input
                  type="radio"
                  name="bits"
                  value={p.bits}
                  checked={bits === p.bits}
                  onChange={() => {
                    touched.current = true;
                    setBits(p.bits);
                  }}
                />
                <span>{p.bits}-bit</span>
              </label>
            ))}
          </div>
          <p className="bits-note">{note}</p>
        </fieldset>
      </div>
    </section>
  );
}
