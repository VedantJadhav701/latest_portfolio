'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { PHOTOS } from '@/lib/content';

export default function Photos() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = PHOTOS[index];

  return (
    <>
      <ul className="photos">
        {PHOTOS.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-label={`Enlarge photo: ${p.caption}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image src={p.src} alt="" width={p.width} height={p.height} sizes="(max-width: 800px) 46vw, 18vw" />
            </button>
          </li>
        ))}
      </ul>
      {/* The click handler covers Safari, which lacks closedby. */}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo"
        {...{ closedby: 'any' }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <figure>
          <Image src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} sizes="92vw" />
          <figcaption>
            <span>{photo.caption}</span>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
