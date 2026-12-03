import type { Metadata } from 'next';
import Link from 'next/link';
import { Cta, DEMO_URL, WA_URL } from '@/components/apple/Bits';
import {
  IconBed,
  IconBranch,
  IconClock,
  IconEye,
  IconKey,
  IconReceipt,
} from '@/components/apple/Icons';
import { SpatialReveal, Tilt3D } from '@/components/apple/SpatialStage';

export const metadata: Metadata = {
  title: 'SharpTable for Hotels | Room Service, Outlet Charges & Keycard Logging',
  description:
    'SharpTable for Nigerian hotels: room service ordering, outlet charges posted to the guest ledger, keycard logging, housekeeping and end-of-day reports.',
};

const TOOLS = [
  {
    icon: <IconBed size={20} />,
    t: 'Room service',
    d: 'Guests scan in-room and pay before orders reach the kitchen.',
  },
  {
    icon: <IconKey size={20} />,
    t: 'Keycard logging',
    d: 'Clear record of who entered which room and when.',
  },
  {
    icon: <IconReceipt size={20} />,
    t: 'Charge to room',
    d: 'Bar and restaurant charges post straight to the guest ledger.',
  },
  {
    icon: <IconClock size={20} />,
    t: 'Housekeeping',
    d: 'Track rooms from dirty to inspected with maintenance flags.',
  },
  {
    icon: <IconEye size={20} />,
    t: 'Approvals',
    d: 'Every void, discount, and rate override logged with manager alerts.',
  },
  {
    icon: <IconBranch size={20} />,
    t: 'End of day',
    d: 'Revenue, collections, outlet charges, and rooms in one report.',
  },
];

export default function ForHotelsPage() {
  return (
    <>
      <section className="tile pb saas-sub-hero">
        <div className="head">
          <h1>Built for hotels too.</h1>
          <p className="sub">Rooms, restaurants, bars, and housekeeping on one ledger.</p>
          <Cta
            href={DEMO_URL}
            label="Book a 15-minute demo"
            more="Chat on WhatsApp"
            moreHref={WA_URL}
            text="See pricing"
            textHref="/pricing"
          />
        </div>
      </section>

      <section className="tile pale pb">
        <SpatialReveal>
          <div className="head">
            <h2>One system for the property.</h2>
            <p className="sub">Every room and outlet stays in sync.</p>
          </div>
        </SpatialReveal>
        <div className="wrap">
          <div className="grid c3">
            {TOOLS.map((m, idx) => (
              <SpatialReveal key={m.t} delay={idx * 0.05}>
                <Tilt3D maxTilt={5} className="saas-pillar-tilt">
                  <div className="card saas-pillar-card">
                    <div className="ic">{m.icon}</div>
                    <h3>{m.t}</h3>
                    <p>{m.d}</p>
                  </div>
                </Tilt3D>
              </SpatialReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tile pb saas-prefoot">
        <SpatialReveal>
          <div className="head">
            <h2>₦3,000 per room / month.</h2>
            <p className="sub">Minimum ₦75,000/month. On-property outlets included.</p>
            <div className="links">
              <Link className="pill" href={DEMO_URL}>
                Book a 15-minute demo
              </Link>
              <a className="pill o" href="mailto:info@sharptable.com.ng">
                Get a quote ›
              </a>
            </div>
          </div>
        </SpatialReveal>
      </section>
    </>
  );
}
