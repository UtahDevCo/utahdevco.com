'use client';

import NextImage from 'next/image';
import { useState } from 'react';

export function HeroFlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      aria-label={
        flipped
          ? 'Showing original red rock cliff photograph. Hover away or activate to return to the Moebius-style illustration.'
          : 'Showing Moebius-style red rock cliff illustration. Hover or activate to flip to the original photograph.'
      }
      aria-pressed={flipped}
      className='hero-flip-scene flex-1 basis-[420px] cursor-pointer select-none focus-visible:outline-none'
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          setFlipped(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setFlipped(false);
        }
      }}
      role='button'
      tabIndex={0}
    >
      <div className='hero-flip-inner aspect-[4/3] w-full' data-flipped={flipped}>
        {/* Front: Moebius-style illustration */}
        <div className='hero-flip-face hero-flip-front'>
          <NextImage
            alt='Ligne claire illustration of hikers on a red rock cliff ledge overlooking a turquoise valley under pastel clouds'
            className='block h-full w-full object-cover'
            height={1752}
            priority
            quality={100}
            sizes='(max-width: 1024px) 100vw, 540px'
            src='/images/redesign/hero-utah-cliffs.jpg'
            width={2336}
          />
        </div>

        {/* Back: Original inspiration photograph */}
        <div className='hero-flip-face hero-flip-back'>
          <NextImage
            alt='Original photograph of hikers standing on a red rock cliff ledge overlooking a canyon valley'
            className='block h-full w-full object-cover'
            height={3072}
            priority
            quality={100}
            sizes='(max-width: 1024px) 100vw, 540px'
            src='/images/redesign/hero-utah-cliffs-photo.jpg'
            width={4080}
          />
        </div>
      </div>
    </div>
  );
}
