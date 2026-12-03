'use client';

import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const SAAS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Interactive 3D perspective tilt wrapper with spring physics and subtle specular sheen.
 * Keeps a single stable DOM tree across SSR/hydration and flattens cleanly under prefers-reduced-motion.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  lift = true,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  lift?: boolean;
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const springCfg = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rx, springCfg);
  const rotateY = useSpring(ry, springCfg);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.28), transparent 62%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set((0.5 - py) * maxTilt * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="st-3d-perspective">
      <motion.div
        ref={ref}
        className={`st-3d-tilt ${className}`}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        animate={prefersReduced ? undefined : { y: lift && hovered ? -4 : 0 }}
        transition={{ duration: 0.28, ease: SAAS_EASE }}
      >
        {children}
        {glare && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            className="st-3d-glare"
            style={{ background: glareBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.24 }}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven 3D perspective unfold stage for the hero product showcase.
 * Always attaches stageRef to avoid Framer Motion unhydrated-target warnings under reduced motion.
 */
export function HeroStage3D({ children }: { children: ReactNode }) {
  const prefersReduced = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 92%', 'center 42%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  const scrollRotateX = useTransform(smoothProgress, [0, 1], [11, 0]);
  const scrollScale = useTransform(smoothProgress, [0, 1], [0.955, 1]);
  const scrollY = useTransform(smoothProgress, [0, 1], [24, 0]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const tiltX = useSpring(pointerY, { stiffness: 160, damping: 24 });

  const combinedRotateX = useTransform(
    [scrollRotateX, tiltX],
    ([sx, tx]: number[]) => sx + tx
  );

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 6);
    pointerY.set(-ny * 4);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="st-hero-stage"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="st-hero-floor" aria-hidden="true" />
      <motion.div
        className="st-hero-plane"
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: combinedRotateX,
                rotateY: tiltY,
                scale: scrollScale,
                y: scrollY,
                transformStyle: 'preserve-3d',
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Clean, subtle spatial reveal on scroll — short travel, stable tree across hydration.
 */
export function SpatialReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const [ready, setReady] = useState(false);

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => setReady(true)}
      viewport={{ once: true, amount: 0.16 }}
      animate={
        prefersReduced
          ? { opacity: 1, y: 0 }
          : ready
            ? { opacity: 1, y: 0 }
            : { opacity: 0.92, y: 14 }
      }
      transition={{ duration: prefersReduced ? 0 : 0.52, delay: prefersReduced ? 0 : delay, ease: SAAS_EASE }}
    >
      {children}
    </motion.div>
  );
}
