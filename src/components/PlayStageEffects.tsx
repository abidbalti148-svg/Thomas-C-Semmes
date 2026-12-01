import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PlayData } from '../types/story';

interface PlayStageEffectsProps {
  atmosphere?: PlayData['heroAtmosphere'];
  accentColor: string;
  subtle?: boolean;
}

export const PlayStageEffects: React.FC<PlayStageEffectsProps> = ({
  atmosphere,
  accentColor,
  subtle = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const baseOpacity = subtle ? 0.36 : 0.72;

  if (!atmosphere) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ opacity: baseOpacity }}
    >
      {/* 1. The Waffle Hut — Diagonal storm rain streaks & warm diner neon glow */}
      {atmosphere === 'rain-diner' && (
        <>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.22, 0.38, 0.22], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, ${accentColor}44 0%, transparent 72%)` }}
          />
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            {[120, 260, 410, 560, 720, 880, 1030, 1180, 1320].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1={-120}
                x2={x - 140}
                y2={1020}
                stroke={idx % 3 === 0 ? accentColor : '#f3e4c9'}
                strokeOpacity={idx % 2 === 0 ? 0.22 : 0.14}
                strokeWidth={idx % 3 === 0 ? 1.8 : 1.1}
                strokeDasharray="36 90"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { strokeDashoffset: [0, -252] }
                }
                transition={{
                  duration: 2.4 + (idx % 3) * 0.55,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}
          </svg>
        </>
      )}

      {/* 2. Hurricane Helga — Spinning vortex rings & sweeping wind shear */}
      {atmosphere === 'hurricane-swirl' && (
        <>
          <motion.svg
            viewBox="0 0 800 800"
            className="absolute -right-24 -top-20 w-[640px] h-[640px] opacity-40"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="400"
              cy="400"
              r="310"
              fill="none"
              stroke={accentColor}
              strokeWidth="10"
              strokeDasharray="170 75"
              strokeOpacity="0.45"
            />
            <circle
              cx="400"
              cy="400"
              r="210"
              fill="none"
              stroke="#faae2b"
              strokeWidth="6"
              strokeDasharray="110 65"
              strokeOpacity="0.38"
            />
            <circle
              cx="400"
              cy="400"
              r="110"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeDasharray="55 45"
              strokeOpacity="0.28"
            />
          </motion.svg>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ['-6%', '6%', '-6%'], opacity: [0.16, 0.3, 0.16] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{
              background: `linear-gradient(108deg, transparent 22%, ${accentColor}26 50%, transparent 78%)`,
            }}
          />
        </>
      )}

      {/* 3. Intelligent Life — Sweeping UFO tractor beam & Cape Canaveral signal rings */}
      {atmosphere === 'ufo-beam' && (
        <>
          <motion.svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <motion.polygon
              points="720,-40 420,920 1020,920"
              fill={accentColor}
              fillOpacity="0.16"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.35, 0.72, 0.35] }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {[110, 190, 270].map((r, i) => (
              <motion.circle
                key={r}
                cx="1160"
                cy="240"
                r={r}
                fill="none"
                stroke="#5ad65a"
                strokeWidth="1.5"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.85, 1.15, 0.85], opacity: [0.12, 0.38, 0.12] }
                }
                transition={{
                  duration: 3.8 + i * 0.7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.svg>
        </>
      )}

      {/* 4. I Dream of Jimmy — Ascending pink genie mist & coastal bottle shimmer */}
      {atmosphere === 'genie-mist' && (
        <>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [18, -24, 18], scale: [1, 1.07, 1], opacity: [0.24, 0.42, 0.24] }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[-8%] left-[12%] w-[520px] h-[520px] rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, ${accentColor}45 0%, transparent 72%)` }}
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-14, 20, -14], scale: [1.04, 0.96, 1.04], opacity: [0.18, 0.34, 0.18] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[8%] right-[14%] w-[440px] h-[440px] rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(255,154,209,0.28) 0%, transparent 72%)' }}
          />
        </>
      )}

      {/* 5. The Square Grouper — Dawn Gulf Stream ocean swells */}
      {atmosphere === 'ocean-tides' && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d="M-120 620 Q 240 560 600 620 T 1320 620 T 1680 620 L 1680 940 L -120 940 Z"
            fill={accentColor}
            fillOpacity="0.18"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -90, 0] }
            }
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-160 695 Q 200 650 560 695 T 1280 695 T 1680 695 L 1680 940 L -160 940 Z"
            fill="#32788b"
            fillOpacity="0.24"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [-60, 40, -60] }
            }
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      )}

      {/* 6. HOA — Condo broadcast tower signal waves & drone radar sweep */}
      {atmosphere === 'hoa-radar' && (
        <svg
          viewBox="0 0 800 800"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] opacity-40"
        >
          {[140, 230, 320].map((radius, idx) => (
            <circle
              key={radius}
              cx="400"
              cy="400"
              r={radius}
              fill="none"
              stroke={accentColor}
              strokeOpacity={0.28 - idx * 0.06}
              strokeWidth="1.5"
              strokeDasharray="10 12"
            />
          ))}
          <motion.line
            x1="400"
            y1="400"
            x2="400"
            y2="75"
            stroke={accentColor}
            strokeWidth="3"
            strokeOpacity="0.55"
            style={{ originX: '400px', originY: '400px' }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      )}

      {/* 7. Sunshine and Sinkholes — Warm stage footlights across crimson curtains */}
      {atmosphere === 'stage-curtain' && (
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.25, 0.48, 0.25], scale: [1, 1.05, 1] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-0 top-0 h-[70%]"
          style={{
            background: `radial-gradient(ellipse at 50% 15%, ${accentColor}42 0%, rgba(243,228,201,0.12) 45%, transparent 75%)`,
          }}
        />
      )}
    </div>
  );
};
