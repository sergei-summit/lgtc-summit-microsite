'use client';

import { useRef, useState } from 'react';
import type { Photo } from '@/content/page';

/**
 * Photos of one location as a swipeable strip (Mitch via Sergei, Dec 12 2026): a native scroll-snap scroller,
 * so swiping and trackpads work with no script, plus previous / next buttons over a soft dark gradient and a
 * "2 / 5" count. The buttons carry data attributes too, so the script-free preview can wire them by hand.
 */
export default function PhotoGallery({ photos, label }: { photos: Photo[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const go = (step: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.min(Math.max(index + step, 0), photos.length - 1);
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };
  return (
    <div data-gallery className="relative" role="group" aria-roledescription="gallery" aria-label={label}>
      <ul
        ref={track}
        data-gallery-track
        tabIndex={0}
        aria-label={`${label}, scroll sideways`}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex aspect-[3/2] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <li key={photo.src.src} className="w-full shrink-0 snap-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src.src}
              srcSet={photo.small ? `${photo.small.src} ${photo.small.width}w, ${photo.src.src} ${photo.src.width}w` : undefined}
              sizes={photo.small ? '(min-width: 768px) 560px, calc(100vw - 2rem)' : undefined}
              alt={photo.alt}
              width={photo.src.width}
              height={photo.src.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 pb-3">
        <span data-gallery-count aria-live="polite" className="rounded-full bg-black/70 px-3 py-1 text-base font-semibold text-white">
          {index + 1} / {photos.length}
        </span>
        <span className="flex gap-2">
          {[
            { step: -1, label: 'Previous photo', d: 'M15 18l-6-6 6-6' },
            { step: 1, label: 'Next photo', d: 'M9 18l6-6-6-6' },
          ].map((b) => (
            <button
              key={b.step}
              type="button"
              data-gallery-step={b.step}
              onClick={() => go(b.step)}
              aria-label={b.label}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-white/90 text-se-green-800 shadow-se-card hover:bg-white"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="h-5 w-5">
                <path d={b.d} />
              </svg>
            </button>
          ))}
        </span>
      </div>
    </div>
  );
}
