import { QUOTE, SHOW, VENUES } from '@/lib/trust';

export function Venues() {
  if (!SHOW.venues) return null;
  return (
    <section className="tile pb" aria-labelledby="venues-h">
      <div className="head">
        <h2 id="venues-h">Running on SharpTable</h2>
      </div>
      <ul className="venue-row">
        {VENUES.map((v) => (
          <li key={v.name}>
            {v.logo ? <img src={v.logo} alt="" /> : <span aria-hidden="true">{v.type[0]}</span>}
            <b>{v.name}</b>
            <small>{v.type}</small>
          </li>
        ))}
      </ul>
      <figure className="venue-quote">
        <blockquote>{QUOTE.text}</blockquote>
        <figcaption>{QUOTE.by}</figcaption>
      </figure>
    </section>
  );
}
