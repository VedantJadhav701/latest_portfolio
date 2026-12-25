'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { src: string; poster: string; width: number; height: number; label: string; silent?: boolean };

/** Plays muted on a loop while on screen. Press the film to pause it, or the corner button for sound. `silent` films have none. */
export default function Film({ src, poster, width, height, label, silent }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true; // React does not write the muted attribute, and autoplay needs it.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches || !!saveData;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {}); // Refused in low-power mode: the play button stays.
      },
      { threshold: 0.4 },
    );
    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  function togglePlay() {
    const v = video.current!;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  function toggleSound() {
    const v = video.current!;
    v.muted = !v.muted;
    if (!v.muted && v.paused) togglePlay();
  }

  return (
    <div className={silent ? 'film film-phone' : 'film'}>
      <video
        ref={video}
        src={src}
        poster={poster}
        width={width}
        height={height}
        preload="none"
        loop
        muted
        playsInline
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        {...{ loading: 'lazy' }}
      />
      <button type="button" className="film-play" aria-label={playing ? 'Pause video' : 'Play video'} onClick={togglePlay}>
        {!playing && (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        )}
      </button>
      {!silent && (
        <button type="button" className="film-sound" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
            {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M15.5 9a4.2 4.2 0 0 1 0 6m2.6-8.6a8 8 0 0 1 0 11.2" />}
          </svg>
        </button>
      )}
    </div>
  );
}
