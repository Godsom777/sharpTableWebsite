'use client';

import { AuthProvider } from '@/contexts/AuthContext';
import { PaymentProvider } from '@/contexts/PaymentContext';
import { Nav } from '@/components/apple/Nav';
import { Foot } from '@/components/apple/Foot';
import { Motion } from '@/components/apple/Motion';
import { SAAS_EASE } from '@/components/apple/SpatialStage';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import React, { useEffect, useRef } from 'react';
import '@/components/apple/apple.css';

// The sign-up/payment modal is closed on first paint, so load its code after hydration.
const PaymentModal = dynamic(
  () => import('@/components/PaymentModal').then((m) => m.PaymentModal),
  { ssr: false }
);

function SmoothRouteCanvas({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = Boolean(useReducedMotion());
  const hasMounted = useRef(false);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  const shouldAnimate = hasMounted.current && !prefersReduced;

  return (
    <motion.main
      key={pathname}
      initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.34 : 0, ease: SAAS_EASE }}
    >
      {children}
    </motion.main>
  );
}

export default function SiteWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <PaymentProvider>
        <MotionConfig reducedMotion="user">
          <div className="ap">
            <Nav />
            <SmoothRouteCanvas>{children}</SmoothRouteCanvas>
            <Foot />
            <Motion />
          </div>
          <PaymentModal />
        </MotionConfig>
      </PaymentProvider>
    </AuthProvider>
  );
}
