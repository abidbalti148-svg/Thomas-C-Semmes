import React from 'react';

interface AtmosphericSvgPanelProps {
  motif: 'spotlight-curtain' | 'marquee-board' | 'beach-stage' | 'storm-radar' | 'diner-neon';
  accentColor: string;
}

export const AtmosphericSvgPanel: React.FC<AtmosphericSvgPanelProps> = ({
  motif,
  accentColor,
}) => {
  return (
    <div className="relative w-full aspect-[16/10] bg-[#070709] border border-white/15 rounded-xl overflow-hidden flex items-center justify-center">
      {motif === 'spotlight-curtain' && (
        <svg viewBox="0 0 640 400" className="w-full h-full">
          <defs>
            <linearGradient id="stageCone" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="#070709" />
          <polygon points="320,25 130,360 510,360" fill="url(#stageCone)" />
          <ellipse cx="320" cy="348" rx="190" ry="26" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeWidth="2" />
          <path d="M0 0 Q95 140 55 400 L0 400 Z" fill="#111116" stroke="white" strokeOpacity="0.22" strokeWidth="2" />
          <path d="M640 0 Q545 140 585 400 L640 400 Z" fill="#111116" stroke="white" strokeOpacity="0.22" strokeWidth="2" />
          <circle cx="320" cy="34" r="10" fill={accentColor} />
        </svg>
      )}

      {motif === 'marquee-board' && (
        <svg viewBox="0 0 640 400" className="w-full h-full">
          <rect width="640" height="400" fill="#070709" />
          <rect x="70" y="70" width="500" height="240" rx="16" fill="#0e0e13" stroke={accentColor} strokeWidth="3" />
          <rect x="92" y="92" width="456" height="196" rx="10" fill="none" stroke="white" strokeOpacity="0.22" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={100 + i * 62} cy={70} r="4" fill={accentColor} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={`b-${i}`} cx={100 + i * 62} cy={310} r="4" fill={accentColor} />
          ))}
          <line x1="130" y1="150" x2="510" y2="150" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="130" y1="205" x2="510" y2="205" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="130" y1="260" x2="510" y2="260" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
          <rect x="170" y="128" width="300" height="18" rx="4" fill={accentColor} fillOpacity="0.55" />
          <rect x="210" y="182" width="220" height="16" rx="4" fill="white" fillOpacity="0.6" />
          <rect x="245" y="238" width="150" height="14" rx="4" fill={accentColor} fillOpacity="0.38" />
        </svg>
      )}

      {motif === 'beach-stage' && (
        <svg viewBox="0 0 640 400" className="w-full h-full">
          <rect width="640" height="400" fill="#070709" />
          <circle cx="320" cy="215" r="95" fill={accentColor} fillOpacity="0.16" />
          <path d="M0 270 Q160 245 320 270 T640 270" fill="none" stroke={accentColor} strokeWidth="3" />
          <path d="M0 295 Q160 275 320 295 T640 295" fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M0 335 L640 335" stroke={accentColor} strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="320" cy="180" r="46" fill="none" stroke={accentColor} strokeWidth="2.5" strokeOpacity="0.85" />
        </svg>
      )}

      {motif === 'storm-radar' && (
        <svg viewBox="0 0 640 400" className="w-full h-full">
          <rect width="640" height="400" fill="#070709" />
          <circle cx="320" cy="200" r="150" fill="none" stroke="white" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="320" cy="200" r="105" fill="none" stroke={accentColor} strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="320" cy="200" r="60" fill={accentColor} fillOpacity="0.14" stroke={accentColor} strokeWidth="2.5" />
          <circle cx="320" cy="200" r="14" fill="#070709" stroke="white" strokeWidth="2.5" />
          <path d="M170 200 C170 110, 320 60, 410 110" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M470 200 C470 290, 320 340, 230 290" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}

      {motif === 'diner-neon' && (
        <svg viewBox="0 0 640 400" className="w-full h-full">
          <rect width="640" height="400" fill="#070709" />
          <ellipse cx="320" cy="200" rx="180" ry="130" fill={accentColor} fillOpacity="0.12" />
          <path
            d="M320 300 C320 300 200 220 200 145 C200 105 234 78 270 78 C295 78 312 94 320 112 C328 94 345 78 370 78 C406 78 440 105 440 145 C440 220 320 300 320 300 Z"
            fill="none"
            stroke={accentColor}
            strokeWidth="4"
          />
          <line x1="230" y1="120" x2="410" y2="230" stroke="white" strokeOpacity="0.22" strokeWidth="2" />
          <line x1="410" y1="120" x2="230" y2="230" stroke="white" strokeOpacity="0.22" strokeWidth="2" />
          <rect x="195" y="324" width="250" height="28" rx="14" fill="none" stroke={accentColor} strokeOpacity="0.7" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
};
