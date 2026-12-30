'use client';

import { useEffect, useState } from 'react';
import { SHOW, TESTIMONIALS } from '@/lib/trust';

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 6000);
    return () => clearTimeout(t);
  }, [active, paused]);

  if (!SHOW.testimonials) return null;
  return (
    <section
      className="tile pb"
      aria-labelledby="testimonials-h"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="head">
        <h2 id="testimonials-h">From the floor</h2>
      </div>
      <div className="quotes">
        {TESTIMONIALS.map((t, i) => (
          <figure key={i} className={i === active ? 'on' : undefined} aria-hidden={i !== active}>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <b>{t.name}</b>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="quote-dots">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show quote ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
