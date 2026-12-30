import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Cta, DEMO_URL, WA_URL } from '@/components/apple/Bits';
import { COMPANY, PEOPLE, SHOW, STORY } from '@/lib/trust';

export const metadata: Metadata = {
  title: 'About | SharpTable',
  description:
    'Who builds SharpTable, the Lagos-built operating system for Nigerian restaurants and hotels.',
};

export default function AboutPage() {
  if (!SHOW.about) notFound();
  return (
    <>
      <section className="tile hero-band pb">
        <div className="head about-head">
          <h1>Built in Lagos, for how hospitality works here.</h1>
          <p className="sub">
            SharpTable helps restaurants and hotels get every order paid and see every branch clearly.
          </p>
        </div>
      </section>
      <section className="tile pale pb">
        <div className="head about-head">
          <h2>Why we built it</h2>
          <p className="sub">{STORY}</p>
        </div>
      </section>
      <section className="tile pb">
        <div className="head about-head">
          <h2>Who we are</h2>
        </div>
        <ul className="people">
          {PEOPLE.map((p) => (
            <li key={p.name}>
              {p.photo ? <img src={p.photo} alt={p.name} /> : <span aria-hidden="true">Photo</span>}
              <b>{p.name}</b>
              <small>{p.role}</small>
              <p>{p.bio}</p>
            </li>
          ))}
        </ul>
        <div className="head about-head" style={{ marginTop: 56 }}>
          <p className="sub">
            Investor or partner?{' '}
            <a className="lm" href={`mailto:${COMPANY.email}`}>
              Email us ›
            </a>
          </p>
          <Cta href={DEMO_URL} label="Book a 15-minute demo" more="Chat on WhatsApp" moreHref={WA_URL} />
        </div>
      </section>
    </>
  );
}
