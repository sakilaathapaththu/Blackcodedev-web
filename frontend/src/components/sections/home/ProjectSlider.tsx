'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';

export type Slide = { image: StaticImageData; alt: string };

const INTERVAL_MS = 4000;

/** Cross-fading project screenshots. Advances on its own; the dots jump to a slide. */
export function ProjectSlider({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // A timeout keyed on `active` gives a manually chosen slide its full time.
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, slides.length]);

  return (
    <div
      className="project-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.alt}
          src={slide.image}
          alt={slide.alt}
          fill
          sizes="(max-width: 768px) 100vw, 450px"
          placeholder="blur"
          className={index === active ? 'project-slide active' : 'project-slide'}
          aria-hidden={index !== active}
        />
      ))}
      <div className="project-slider-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.alt}
            type="button"
            className={index === active ? 'project-slider-dot active' : 'project-slider-dot'}
            aria-label={`Show screenshot ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
