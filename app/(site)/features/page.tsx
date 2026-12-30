import type { Metadata } from 'next';
import { Cap, Card, Cta, Demo, Phone, Screen, DEMO_URL, WA_URL } from '@/components/apple/Bits';
import {
  IconBox,
  IconBranch,
  IconEye,
  IconMessage,
  IconSplit,
  IconUsers,
} from '@/components/apple/Icons';
import { SpatialReveal, Tilt3D } from '@/components/apple/SpatialStage';

export const metadata: Metadata = {
  title: 'Features | SharpTable Restaurant Operating System',
  description:
    'QR ordering and table payment, live kitchen display, owner oversight across branches, audit log, WhatsApp ordering, staff roles and inventory.',
};

const MORE = [
  {
    icon: <IconEye size={20} />,
    t: 'Audit log',
    d: 'Every void, discount, and price edit logged with staff name and time.',
  },
  {
    icon: <IconMessage size={20} />,
    t: 'WhatsApp ordering',
    d: 'Guests order on WhatsApp and pay before tickets reach the kitchen.',
  },
  {
    icon: <IconUsers size={20} />,
    t: 'Named staff roles',
    d: 'Individual logins with permissions tailored to every role.',
  },
  {
    icon: <IconBox size={20} />,
    t: 'Live inventory',
    d: 'Recipe availability and low-stock alerts updated as dishes sell.',
  },
  {
    icon: <IconSplit size={20} />,
    t: 'Split bills',
    d: 'Guests at one table pick their own items and pay their share.',
  },
  {
    icon: <IconBranch size={20} />,
    t: 'Every branch',
    d: 'Monitor sales, voids, and discounts across all locations live.',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="tile pb saas-sub-hero">
        <div className="head">
          <h1>Table to kitchen to close.</h1>
          <p className="sub">Every tool included on every plan.</p>
          <Cta
            href={DEMO_URL}
            label="Book a 15-minute demo"
            more="See pricing"
            moreHref="/pricing"
            text="Chat on WhatsApp"
            textHref={WA_URL}
          />
        </div>
        <div className="art dev">
          <Tilt3D maxTilt={7} glare={false}>
            <Phone src="/app-shots/diner-menu.png" alt="SharpTable QR menu on a phone" priority />
          </Tilt3D>
        </div>
        <Demo />
      </section>

      <section className="tile pale pb">
        <SpatialReveal>
          <div className="head">
            <h2>Nothing unpaid gets cooked.</h2>
            <p className="sub">Paid tickets queue live by table with drinks separated cleanly.</p>
          </div>
        </SpatialReveal>
        <div className="art dev">
          <figure>
            <Tilt3D maxTilt={5} glare={false} className="st-3d-full">
              <Screen
                kind="tablet"
                src="/app-shots/kitchen.webp"
                alt="SharpTable kitchen display with paid orders queued by table"
              />
            </Tilt3D>
            <Cap>Every order, in order</Cap>
          </figure>
        </div>
      </section>

      <section className="tile pb">
        <SpatialReveal>
          <div className="head dash-h">
            <h2>Stock and sales, live.</h2>
            <p className="sub">Update menus in seconds and close every payment method in one minute.</p>
          </div>
        </SpatialReveal>
        <div className="art dev">
          <div className="dash">
            <figure>
              <Tilt3D maxTilt={4} glare={false} className="st-3d-full">
                <Screen
                  kind="laptop"
                  src="/app-shots/dashboard.webp"
                  mobileSrc="/app-shots/dashboard-390.webp"
                  alt="SharpTable owner dashboard menu manager with stock levels"
                />
              </Tilt3D>
              <Cap>Menu and stock, live</Cap>
            </figure>
            <figure>
              <Tilt3D maxTilt={5} className="st-3d-full">
                <Card
                  src="/app-shots/history.webp"
                  alt="SharpTable sales history with daily totals by payment type"
                />
              </Tilt3D>
              <Cap>End-of-day totals by payment type</Cap>
            </figure>
          </div>
        </div>
      </section>

      <section className="tile pale pb">
        <SpatialReveal>
          <div className="head">
            <h2>Everything built in.</h2>
          </div>
        </SpatialReveal>
        <div className="wrap">
          <div className="grid c3">
            {MORE.map((m, idx) => (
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
            <h2>Every feature on every plan.</h2>
            <p className="sub">Restaurants from ₦50,000 a month. Hotels priced per room.</p>
            <Cta href={DEMO_URL} label="Book a 15-minute demo" more="See pricing" moreHref="/pricing" />
          </div>
        </SpatialReveal>
      </section>
    </>
  );
}
