import React from 'react';
import { motion } from 'motion/react';
import { StartProsceniumSvg } from './ExactSvgs';

interface IntroCurtainProps {
  onStart: (withSound: boolean) => void;
}

const SPLASH_PLAYS = [
  'The Waffle Hut',
  'Hurricane Helga',
  'Intelligent Life',
  'I Dream of Jimmy',
  'The Square Grouper',
  'HOA',
];

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onStart }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 py-10 text-center bg-black/55 backdrop-blur-[2px]"
    >
      <div className="relative max-w-xl mx-auto flex flex-col items-center justify-center gap-6">
        {/* Background line-art theater proscenium */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[52%] opacity-15"
        >
          <StartProsceniumSvg className="w-[72vw] sm:w-[32vw] max-w-[380px] aspect-square" />
        </div>

        <div className="relative z-10 space-y-2">
          <h1 className="font-spicy text-4xl sm:text-6xl text-[#F3E4C9] tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            Six Funny Plays
          </h1>
          <p className="font-ui uppercase text-sm sm:text-base tracking-[0.42em] text-[#EB825C] font-semibold">
            V O L U M E I
          </p>
        </div>

        <ul className="relative z-10 space-y-1.5 sm:space-y-2 font-editorial text-lg sm:text-2xl text-white/95 tracking-wide">
          {SPLASH_PLAYS.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>

        <div className="relative z-10 pt-3">
          <button
            type="button"
            onClick={() => onStart(true)}
            className="tsd-pill-btn text-sm sm:text-base px-9 py-3 cursor-pointer whitespace-nowrap"
          >
            <span>Enter in the theater</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
