import Link from 'next/link';
import { Cta, DEMO_URL, WA_URL } from '@/components/apple/Bits';
import { CustomerApp, ManagerApp } from '@/components/apple/AppSections';
import Compare from '@/components/apple/Compare';
import { EcosystemBeams } from '@/components/apple/EcosystemBeams';
import { Faq, type QA } from '@/components/apple/Faq';
import {
  HospitalityPillars,
  ProductExplorer3D,
  SaasHero,
} from '@/components/apple/SaasHome';
import { Testimonials } from '@/components/apple/Testimonials';
import { Venues } from '@/components/apple/Venues';
import { SpatialReveal } from '@/components/apple/SpatialStage';

const faqs: QA[] = [
  {
    q: 'How much does it cost?',
    a: 'Restaurants pay from ₦50,000 a month, priced by number of branches. Hotels pay ₦3,000 per room, minimum ₦75,000. Every feature is included, with zero commission and no setup fee.',
  },
  {
    q: 'How long is setup?',
    a: 'About 30 minutes on the phones, tablets, or laptops you already own.',
  },
  {
    q: 'Do guests need an app?',
    a: 'No. They scan a table or room QR code and order in their browser or on WhatsApp.',
  },
  {
    q: 'What if a guest orders without paying?',
    a: 'Nothing reaches the kitchen until payment clears. Zero unpaid plates.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. No lock-in contracts.',
  },
];

export default function HomePage() {
  return (
    <div className="home">
      {/* Band 1 (White): Apple-clean SaaS Hero + 3D Scroll-Unfolding Real Lockup */}
      <SaasHero />

      <Venues />

      {/* Band 2 (Pale): Interactive 3D Station Explorer with Real Screenshots */}
      <ProductExplorer3D />

      <ManagerApp />

      {/* Band 3 (White): Interactive 3D Payment Gate Flow */}
      <section className="tile pb" aria-labelledby="gate-h">
        <SpatialReveal>
          <div className="head">
            <h2 id="gate-h">No payment, no cooking.</h2>
            <p className="sub">Toggle paid or unpaid to see how one gate protects the floor.</p>
          </div>
        </SpatialReveal>
        <EcosystemBeams />
      </section>

      {/* Band 4 (Pale): Restaurants, Bars, Hotels & Key Product Truths */}
      <HospitalityPillars />

      <Testimonials />

      <CustomerApp />

      {/* Band 5 (White): Honest Comparison Table */}
      <Compare />

      {/* Band 6 (Pale): Short Direct FAQ */}
      <section className="tile pale pb" aria-labelledby="faq-h">
        <SpatialReveal>
          <div className="head">
            <h2 id="faq-h">Common questions.</h2>
          </div>
        </SpatialReveal>
        <Faq items={faqs} />
        <div className="head">
          <div className="links">
            <Link className="lm" href="/faq">
              All questions ›
            </Link>
          </div>
        </div>
      </section>

      {/* Band 7 (White): Clean Pre-Footer CTA */}
      <section className="tile pb saas-prefoot" aria-labelledby="cta-h">
        <SpatialReveal>
          <div className="head">
            <h2 id="cta-h">See it live in 15 minutes.</h2>
            <p className="sub">From guest phone to kitchen screen to end-of-day report.</p>
            <Cta
              href={DEMO_URL}
              label="Book a 15-minute demo"
              more="Chat on WhatsApp"
              moreHref={WA_URL}
            />
          </div>
        </SpatialReveal>
      </section>
    </div>
  );
}
