'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IconBed,
  IconBox,
  IconChef,
  IconMessage,
  IconQr,
  IconReceipt,
  IconShieldBlock,
  IconShieldCheck,
  IconUsers,
} from './Icons';
import { SAAS_EASE, Tilt3D } from './SpatialStage';

/**
 * Interactive Payment Gate Flow Diagram.
 * Shows how a verified payment unlocks Kitchen, Staff Log, Stock, and End-of-Day,
 * while an unpaid order stops cleanly at the gate.
 */
export function EcosystemBeams() {
  const [mode, setMode] = useState<'paid' | 'unpaid'>('paid');
  const prefersReduced = useReducedMotion();
  const isPaid = mode === 'paid';

  const inputs = [
    { icon: <IconQr size={17} />, label: 'Table QR' },
    { icon: <IconMessage size={17} />, label: 'WhatsApp' },
    { icon: <IconBed size={17} />, label: 'Hotel Room' },
  ];

  const outputs = [
    {
      icon: <IconChef size={17} />,
      title: 'Kitchen Display',
      sub: 'Queued by table',
    },
    {
      icon: <IconUsers size={17} />,
      title: 'Named Staff Log',
      sub: 'Tagged by worker',
    },
    {
      icon: <IconBox size={17} />,
      title: 'Live Inventory',
      sub: 'Stock deducted',
    },
    {
      icon: <IconReceipt size={17} />,
      title: 'End-of-Day',
      sub: 'Totals updated',
    },
  ];

  return (
    <div className="beam-shell">
      <Tilt3D maxTilt={2.5} lift={false} glare={false} className="st-3d-full">
        <div className="beam-card">
          <div className="beam-toolbar">
            <div className="sim-mode-group" role="group" aria-label="Simulate payment outcome">
              <button
                type="button"
                className="sim-mode-btn"
                aria-pressed={isPaid}
                onClick={() => setMode('paid')}
              >
                Paid order
              </button>
              <button
                type="button"
                className="sim-mode-btn danger"
                aria-pressed={!isPaid}
                onClick={() => setMode('unpaid')}
              >
                Unpaid order
              </button>
            </div>
            <span className={`beam-live-note ${isPaid ? 'ok' : 'blocked'}`}>
              {isPaid
                ? 'Verified: all 4 systems sync live'
                : 'Blocked: nothing reaches the kitchen'}
            </span>
          </div>

          <div className="beam-stage">
            <svg
              className="beam-svg"
              viewBox="0 0 960 340"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {[
                'M 195 68 C 310 68, 330 170, 425 170',
                'M 195 170 L 425 170',
                'M 195 272 C 310 272, 330 170, 425 170',
              ].map((d, i) => (
                <g key={`in-${i}`}>
                  <path d={d} stroke="rgba(11, 27, 51, 0.09)" strokeWidth="2" />
                  {!prefersReduced && (
                    <motion.path
                      d={d}
                      stroke={isPaid ? '#0a66c2' : '#c42b2b'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="34 220"
                      animate={{ strokeDashoffset: [254, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: i * 0.42,
                      }}
                    />
                  )}
                </g>
              ))}

              {[
                'M 535 170 C 625 170, 640 48, 745 48',
                'M 535 170 C 625 170, 640 128, 745 128',
                'M 535 170 C 625 170, 640 212, 745 212',
                'M 535 170 C 625 170, 640 292, 745 292',
              ].map((d, i) => (
                <g key={`out-${i}`}>
                  <path
                    d={d}
                    stroke={isPaid ? 'rgba(11, 27, 51, 0.09)' : 'rgba(11, 27, 51, 0.05)'}
                    strokeWidth="2"
                    strokeDasharray={isPaid ? undefined : '5 6'}
                  />
                  {isPaid && !prefersReduced && (
                    <motion.path
                      d={d}
                      stroke={i % 2 === 0 ? '#147a42' : '#d4a317'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="36 220"
                      animate={{ strokeDashoffset: [256, 0] }}
                      transition={{
                        duration: 2.1,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: 0.35 + i * 0.24,
                      }}
                    />
                  )}
                </g>
              ))}
            </svg>

            <div className="beam-col beam-left">
              {inputs.map((inp) => (
                <div key={inp.label} className="beam-pill-node">
                  <span className="beam-ic">{inp.icon}</span>
                  <strong>{inp.label}</strong>
                </div>
              ))}
            </div>

            <div className={`beam-v-arrow${isPaid ? ' paid' : ' blocked'}`} aria-hidden="true">
              <span className="beam-v-line" />
            </div>

            <div className="beam-col beam-center">
              <motion.div
                className={`beam-hub ${isPaid ? 'paid' : 'blocked'}`}
                animate={
                  prefersReduced
                    ? undefined
                    : { scale: isPaid ? [1, 1.03, 1] : 1 }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="beam-hub-ic">
                  {isPaid ? <IconShieldCheck size={28} /> : <IconShieldBlock size={28} />}
                </div>
                <div>
                  <strong>{isPaid ? 'Payment Gate' : 'Blocked'}</strong>
                  <span>{isPaid ? 'Verified' : 'Unpaid'}</span>
                </div>
              </motion.div>
            </div>

            <div className={`beam-v-arrow${isPaid ? ' paid' : ' stopped'}`} aria-hidden="true">
              <span className="beam-v-line" />
            </div>

            <div className="beam-col beam-right">
              {outputs.map((out, idx) => (
                <motion.div
                  key={out.title}
                  className={`beam-out-node${isPaid ? ' active' : ' dimmed'}`}
                  animate={
                    prefersReduced
                      ? undefined
                      : { x: isPaid ? 0 : 4, opacity: isPaid ? 1 : 0.45 }
                  }
                  transition={{ duration: 0.28, delay: idx * 0.04, ease: SAAS_EASE }}
                >
                  <span className="beam-ic">{out.icon}</span>
                  <div>
                    <strong>{out.title}</strong>
                    <span>{isPaid ? out.sub : 'Waiting for payment'}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}
