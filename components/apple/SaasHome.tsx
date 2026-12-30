'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Card, Cta, DEMO_URL, Phone, Screen, WA_URL } from './Bits';
import {
  IconBed,
  IconBox,
  IconBranch,
  IconChef,
  IconQr,
  IconReceipt,
  IconUsers,
} from './Icons';
import { HeroStage3D, SAAS_EASE, SpatialReveal, Tilt3D } from './SpatialStage';

export type ModuleKey = 'ordering' | 'kitchen' | 'staff' | 'stock' | 'eod';

type ProductModule = {
  id: ModuleKey;
  tab: string;
  title: string;
  desc: string;
  caption: string;
  icon: ReactNode;
};

const MODULES: ProductModule[] = [
  {
    id: 'ordering',
    tab: 'Ordering',
    title: 'Scan, order, and pay on phone.',
    desc: 'QR table menus and WhatsApp ordering. No app download for guests.',
    caption: 'Diner QR menu in browser',
    icon: <IconQr size={16} />,
  },
  {
    id: 'kitchen',
    tab: 'Kitchen',
    title: 'Only paid tickets reach the chef.',
    desc: 'Orders appear live by table once payment clears. Drinks stay separate.',
    caption: 'Live kitchen display',
    icon: <IconChef size={16} />,
  },
  {
    id: 'staff',
    tab: 'Staff',
    title: 'Every worker under their own name.',
    desc: 'Every void, discount, or price edit logs who pressed it and when.',
    caption: 'SharpTable Admin on mobile',
    icon: <IconUsers size={16} />,
  },
  {
    id: 'stock',
    tab: 'Stock',
    title: 'Inventory updates as dishes sell.',
    desc: 'Track recipe counts live and get low-stock alerts before a rush.',
    caption: 'Menu and live stock counts',
    icon: <IconBox size={16} />,
  },
  {
    id: 'eod',
    tab: 'End of Day',
    title: 'Close every branch in one minute.',
    desc: 'Cash, POS, Transfer, and Card tallied with one-click Auditor Print.',
    caption: 'Sales history and EOD totals',
    icon: <IconReceipt size={16} />,
  },
];

const PILLARS = [
  {
    icon: <IconQr size={20} />,
    title: 'Restaurants & Bars',
    desc: 'QR ordering, split bills, and paid-only kitchen tickets.',
  },
  {
    icon: <IconBed size={20} />,
    title: 'Hotels & Rooms',
    desc: 'Room service, charge-to-room ledgers, keycards, and housekeeping.',
  },
  {
    icon: <IconBranch size={20} />,
    title: 'Multi-Branch Control',
    desc: 'Monitor 1 branch or 10 live from one dashboard on phone or laptop.',
  },
];

function ModuleVisual({ id }: { id: ModuleKey }) {
  if (id === 'ordering') {
    return (
      <Tilt3D maxTilt={7} glare={false}>
        <Phone
          src="/app-shots/diner-menu.png"
          alt="SharpTable diner menu on a phone showing dishes and prices in naira"
        />
      </Tilt3D>
    );
  }
  if (id === 'kitchen') {
    return (
      <Tilt3D maxTilt={5} glare={false} className="st-3d-full">
        <Screen
          kind="tablet"
          src="/app-shots/kitchen.webp"
          alt="SharpTable kitchen display with paid orders queued by table"
        />
      </Tilt3D>
    );
  }
  if (id === 'staff') {
    return (
      <Tilt3D maxTilt={7} glare={false}>
        <Phone
          src="/app-shots/admin-mobile.webp"
          alt="SharpTable Admin on mobile"
        />
      </Tilt3D>
    );
  }
  if (id === 'stock') {
    return (
      <Tilt3D maxTilt={4} glare={false} className="st-3d-full">
        <Screen
          kind="laptop"
          src="/app-shots/dashboard.webp"
          mobileSrc="/app-shots/dashboard-390.webp"
          alt="SharpTable admin dashboard showing recipe availability and live stock counts"
        />
      </Tilt3D>
    );
  }
  return (
    <Tilt3D maxTilt={5} className="st-3d-full">
      <Card
        src="/app-shots/history.webp"
        alt="SharpTable End-of-Day sales history with Cash, POS, Transfer, Card and Auditor Print"
      />
    </Tilt3D>
  );
}

export function SaasHero() {
  return (
    <section className="tile saas-hero" aria-label="SharpTable operating system">
      <div className="head saas-hero-head saas-enter-1">
        <h1>
          Every order paid.
          <br />
          Every branch clear.
        </h1>

        <p className="sub">
          The hospitality operating system for Nigerian restaurants, bars, and hotels.
        </p>

        {/* TODO(Okoro): DEMO_URL (interim /pricing) lives in components/apple/Bits.tsx */}
        <div>
          <Cta
            href={DEMO_URL}
            label="Book a 15-minute demo"
            more="Chat on WhatsApp"
            moreHref={WA_URL}
          />
        </div>

        <p className="points">
          <span>From ₦50,000/month</span>
          <span aria-hidden="true">·</span>
          <span>0% commission</span>
          <span aria-hidden="true">·</span>
          <span>30-min setup</span>
          <span aria-hidden="true">·</span>
          <span>Direct to your bank</span>
        </p>
      </div>

      <div className="saas-hero-visual saas-enter-2">
        <HeroStage3D>
          <div className="saas-lockup-wrap">
            <img
              src="/app-shots/admin-lockup-desktop.webp"
              srcSet="/app-shots/admin-lockup-desktop.webp 1x, /app-shots/admin-lockup-desktop@2x.webp 2x, /app-shots/admin-lockup-desktop@3x.webp 3x"
              width={1247}
              height={772}
              alt="SharpTable Admin on desktop and mobile"
              loading="eager"
              decoding="async"
            />
          </div>
        </HeroStage3D>
        <p className="demo">
          <span className="tag">Sample data</span>
        </p>
      </div>
    </section>
  );
}

export function ProductExplorer3D() {
  const [selected, setSelected] = useState<ModuleKey>('ordering');
  const prefersReduced = useReducedMotion();
  const active = MODULES.find((m) => m.id === selected) ?? MODULES[0];

  return (
    <section id="workspace" className="tile pale pb saas-explorer" aria-labelledby="exp-h">
      <SpatialReveal>
        <div className="head">
          <h2 id="exp-h">One system. Every station.</h2>
          <p className="sub">Runs on the phones, tablets, and laptops you already own.</p>
        </div>
      </SpatialReveal>

      <div className="saas-wrap">
        <div className="saas-tabs-wrap">
          <div className="saas-tabs" role="tablist" aria-label="SharpTable stations">
            {MODULES.map((m) => {
              const isSelected = m.id === selected;
              return (
                <button
                  key={m.id}
                  id={`saas-tab-${m.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="saas-station-panel"
                  className={`saas-tab${isSelected ? ' active' : ''}`}
                  onClick={() => setSelected(m.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="saas-tab-pill"
                      className="saas-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="saas-tab-label">
                    {m.icon}
                    {m.tab}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="saas-station-panel"
          role="tabpanel"
          aria-labelledby={`saas-tab-${active.id}`}
          className="saas-stage-perspective"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="saas-stage-card"
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: -7, scale: 0.97, y: 10 }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, rotateY: 0, scale: 1, y: 0 }
              }
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: 7, scale: 0.97, y: -8 }
              }
              transition={{ duration: 0.36, ease: SAAS_EASE }}
            >
              <div className="saas-stage-copy">
                <h3>{active.title}</h3>
                <p>{active.desc}</p>
                <div className="saas-stage-actions">
                  <Link className="lm" href="/features">
                    Explore all features ›
                  </Link>
                </div>
              </div>

              <div className="saas-stage-media">
                <div className="saas-stage-device">
                  <ModuleVisual id={active.id} />
                </div>
                <p className="cap">
                  {active.caption} <span className="tag">· Sample data</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function HospitalityPillars() {
  return (
    <section className="tile pale pb" aria-labelledby="pillars-h">
      <SpatialReveal>
        <div className="head">
          <h2 id="pillars-h">Restaurants, bars, and hotels.</h2>
          <p className="sub">Every feature included on every plan. Money settles straight to your bank.</p>
        </div>
      </SpatialReveal>

      <div className="wrap">
        <div className="grid c3 saas-pillars">
          {PILLARS.map((item, idx) => (
            <SpatialReveal key={item.title} delay={idx * 0.06}>
              <Tilt3D maxTilt={6} className="saas-pillar-tilt">
                <div className="card saas-pillar-card">
                  <div className="ic">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Tilt3D>
            </SpatialReveal>
          ))}
        </div>

        <SpatialReveal delay={0.14}>
          <div className="saas-metrics" aria-label="Key product truths">
            <div>
              <strong>₦50,000</strong>
              <span>starting price / month</span>
            </div>
            <div>
              <strong>0%</strong>
              <span>order commission</span>
            </div>
            <div>
              <strong>30 min</strong>
              <span>setup time</span>
            </div>
          </div>
          <div className="links" style={{ marginTop: 28 }}>
            <Link className="lm" href="/for-hotels">
              SharpTable for Hotels ›
            </Link>
            <Link className="lm" href="/pricing">
              See pricing ›
            </Link>
          </div>
        </SpatialReveal>
      </div>
    </section>
  );
}
