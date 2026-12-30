'use client';

import { PLAY_CUSTOMER, PLAY_MANAGER } from './Bits';
import { SpatialReveal } from './SpatialStage';

type Props = {
  id: string;
  title: string;
  sub: string;
  href: string;
  shot: { src: string; alt: string; width: number; height: number };
  points?: string[];
  note?: string;
  reverse?: boolean;
  pale?: boolean;
};

function AppBand({ id, title, sub, href, shot, points, note, reverse, pale }: Props) {
  return (
    <section className={`tile pb${pale ? ' pale' : ''}`} aria-labelledby={id}>
      <SpatialReveal>
        <div className={`app-band${reverse ? ' reverse' : ''}`}>
          <div className="app-copy">
            <h2 id={id}>{title}</h2>
            <p className="sub">{sub}</p>
            {points && (
              <ul>
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <div className="links">
              <a className="pill o" href={href} target="_blank" rel="noopener noreferrer">
                Get it on Google Play ›
              </a>
            </div>
            {note && <p className="muted app-note">{note}</p>}
          </div>
          <figure className="app-figure">
            <img {...shot} alt={shot.alt} loading="lazy" decoding="async" />
            <figcaption className="cap">
              <span className="tag">Sample data</span>
            </figcaption>
          </figure>
        </div>
      </SpatialReveal>
    </section>
  );
}

export function ManagerApp() {
  return (
    <AppBand
      id="manager-app-h"
      title="Your business, in your pocket."
      sub="Monitor your branches and get alerts wherever you are."
      points={['Live sales and orders', 'Tables and rooms at a glance', 'Recent activity as it happens']}
      note="SharpTable Manager is for businesses on SharpTable."
      href={PLAY_MANAGER}
      shot={{ src: '/app-shots/manager-home.webp', alt: 'SharpTable Manager app home screen with sales, tables, rooms and stock alerts', width: 887, height: 1774 }}
    />
  );
}

export function CustomerApp() {
  return (
    <AppBand
      id="customer-app-h"
      title="Be where your next guest is looking."
      sub="The SharpTable customer app helps people find restaurants and hotels. Join early and get your business in front of them as we grow."
      href={PLAY_CUSTOMER}
      shot={{ src: '/app-shots/customer-discover.webp', alt: 'SharpTable customer app Discover screen listing hotels and restaurants', width: 759, height: 1536 }}
      reverse
    />
  );
}
