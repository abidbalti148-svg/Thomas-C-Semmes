import React from 'react';

export const LogoStackedSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative flex flex-col items-center justify-center select-none text-center -rotate-[3.5deg] ${className}`}
    aria-label="Sunshine and Sinkholes — Six Funny Plays About Florida"
  >
    <div className="font-spicy uppercase tracking-[0.03em] leading-[0.86] drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)] whitespace-nowrap">
      <span className="text-[#F3E4C9] text-[clamp(3.2rem,9.2vw,8.2rem)]">SUNSHINE</span>{' '}
      <span className="text-white text-[clamp(2rem,5.2vw,4.6rem)] align-middle">AND</span>
    </div>

    <div className="font-spicy uppercase tracking-[0.03em] text-[#EB825C] text-[clamp(3.5rem,10vw,9rem)] leading-[0.88] drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)] whitespace-nowrap">
      SINKHOLES
    </div>

    <p className="mt-2 sm:mt-3 font-ui font-semibold uppercase tracking-[0.22em] text-[#F3E4C9] text-sm sm:text-lg md:text-xl leading-[1.2] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
      SIX FUNNY PLAYS
      <br />
      ABOUT FLORIDA
    </p>
  </div>
);

export const LogoHorizontalSvg: React.FC<{
  spotColor: string;
  className?: string;
}> = ({ className = '' }) => (
  <div
    className={`inline-flex items-baseline gap-2 select-none whitespace-nowrap font-spicy uppercase tracking-wide ${className}`}
    aria-label="Sunshine and Sinkholes"
  >
    <span className="text-[#F3E4C9] text-lg sm:text-xl leading-none">SUNSHINE</span>
    <span className="text-white text-sm sm:text-base leading-none">AND</span>
    <span className="text-[#EB825C] text-lg sm:text-xl leading-none">SINKHOLES</span>
  </div>
);

export const StartProsceniumSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    id="start-logo"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 424 340"
    className={className}
    aria-hidden="true"
  >
    {/* Proscenium arch and parted stage curtains */}
    <path
      d="M 28 290 L 28 74 Q 212 18 396 74 L 396 290"
      fill="none"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="16"
    />
    <path
      d="M 52 80 Q 128 165 78 290"
      fill="none"
      stroke="white"
      strokeLinecap="round"
      strokeWidth="14"
    />
    <path
      d="M 372 80 Q 296 165 346 290"
      fill="none"
      stroke="white"
      strokeLinecap="round"
      strokeWidth="14"
    />
    <line
      x1="18"
      y1="296"
      x2="406"
      y2="296"
      stroke="white"
      strokeLinecap="round"
      strokeWidth="14"
    />
  </svg>
);

export const SouthBeachMarkSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`inline-flex items-center gap-2 select-none text-white ${className}`}
    aria-label="The South Beach Players"
  >
    <svg viewBox="0 0 36 28" className="h-5 w-auto" fill="none" aria-hidden="true">
      <path d="M3 25 V8 Q18 1 33 8 V25" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 9 Q15 17 11 25" stroke="#d1494b" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M28 9 Q21 17 25 25" stroke="#d1494b" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
    <span className="font-display font-bold uppercase tracking-wider text-sm leading-none">
      SBP
    </span>
  </div>
);

export const SiteCurtainFrame: React.FC<{
  primaryColor: string;
  closed: boolean;
}> = ({ primaryColor, closed }) => {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none" aria-hidden="true">
      <svg className="w-full h-full block">
        <defs>
          <mask id="site-curtain-mask">
            <rect width="100%" height="100%" fill="white" />
            <rect
              fill="black"
              x={closed ? '50%' : '0%'}
              y="0%"
              width={closed ? '0%' : '100%'}
              height="100%"
              rx="1.9rem"
              ry="1.9rem"
              stroke="white"
              strokeWidth="0.65rem"
              className="transition-all duration-700 ease-[cubic-bezier(0.86,0,0.07,1)]"
            />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          mask="url(#site-curtain-mask)"
          fill={primaryColor}
          className="transition-[fill] duration-700"
        />
      </svg>
    </div>
  );
};
