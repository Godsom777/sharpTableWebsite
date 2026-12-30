import { SHOW, VENUES } from '@/lib/trust';

// Enough copies to fill a wide screen; the track holds two identical halves so the loop is seamless.
const HALF = [...VENUES, ...VENUES, ...VENUES];

export function Venues() {
  if (!SHOW.venues) return null;
  return (
    <section className="logo-strip" aria-label="Venues running on SharpTable">
      <ul>
        {[...HALF, ...HALF].map((v, i) => {
          const copy = i >= VENUES.length;
          return (
            <li key={i} aria-hidden={copy || undefined} className={copy ? 'copy' : undefined}>
              {v.logo ? (
                <img src={v.logo} alt={copy ? '' : v.name} />
              ) : (
                <span role="img" aria-label={`${v.name} logo placeholder`}>
                  LOGO {(i % VENUES.length) + 1}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
