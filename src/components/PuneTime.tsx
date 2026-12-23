'use client';

import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 15_000);
  return () => clearInterval(id);
};

export default function PuneTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => null);
  return <p>{time ? `It’s ${time} in Pune, India` : 'Pune, India'}</p>;
}
