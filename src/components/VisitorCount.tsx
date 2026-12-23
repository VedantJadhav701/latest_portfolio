'use client';

import { useEffect, useState } from 'react';

const SEEN = 'visitor-counted';

// Each browser is counted once. If storage is blocked we only read the count,
// so the same person is not added on every page.
async function load() {
  let first = false;
  try {
    first = localStorage.getItem(SEEN) === null;
    if (first) localStorage.setItem(SEEN, '1');
  } catch {}

  try {
    const res = await fetch('/api/visitors', { method: first ? 'POST' : 'GET' });
    if (!res.ok) throw new Error('No count');
    return (await res.json()).count as number;
  } catch {
    // Not counted, so try again on the next visit.
    if (first) localStorage.removeItem(SEEN);
    return null;
  }
}

export default function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let live = true;
    load().then((n) => live && setCount(n));
    return () => {
      live = false;
    };
  }, []);

  // The empty line keeps its height, so nothing moves when the number arrives.
  return (
    <p className="visitors">
      {count ? `${count.toLocaleString('en-IN')} ${count === 1 ? 'visitor' : 'visitors'} since 23 December 2026` : null}
    </p>
  );
}
