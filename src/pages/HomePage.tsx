import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CAROUSEL_DESTINATIONS, PLAYS } from '../data/chapters';
import { PlayData, RouteId } from '../types/story';
import { LogoStackedSvg } from '../components/ExactSvgs';
import { soundEngine } from '../utils/soundEngine';

interface HomePageProps {
  previewPlay: PlayData | null;
  onPreviewPlay: (play: PlayData | null) => void;
  onNavigate: (route: RouteId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  previewPlay,
  onPreviewPlay,
  onNavigate,
}) => {
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [closingRoute, setClosingRoute] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const total = CAROUSEL_DESTINATIONS.length;
  const containerRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Continuous spring-physics scroll state (in item units)
  const targetPosRef = useRef<number>(0);
  const currentPosRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    moved: number;
  }>({ active: false, startX: 0, lastX: 0, moved: 0 });

  const getWrappedIndex = useCallback(
    (pos: number) => ((Math.round(pos) % total) + total) % total,
    [total],
  );

  const rotateToIndex = useCallback(
    (idx: number) => {
      const currentTarget = targetPosRef.current;
      const baseIndex = getWrappedIndex(currentTarget);
      let delta = idx - baseIndex;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetPosRef.current = Math.round(currentTarget) + delta;
    },
    [getWrappedIndex, total],
  );

  const stepBy = useCallback(
    (delta: number) => {
      soundEngine.playSoftClick();
      const nextTarget = Math.round(targetPosRef.current) + delta;
      targetPosRef.current = nextTarget;
      if (previewPlay) {
        const nextIdx = getWrappedIndex(nextTarget);
        const nextPlay = PLAYS[nextIdx];
        if (nextPlay) {
          onPreviewPlay(nextPlay);
          soundEngine.setChapterTone(nextPlay.ambientFreq);
        }
      }
    },
    [getWrappedIndex, onPreviewPlay, previewPlay],
  );

  // Wheel & keyboard listeners for horizontal arc scroll-driven motion
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 0.5) return;
      e.preventDefault();
      targetPosRef.current += primaryDelta / 340;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stepBy(-1);
      else if (e.key === 'ArrowRight') stepBy(1);
      else if (e.key === 'Escape' && previewPlay) onPreviewPlay(null);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onPreviewPlay, previewPlay, stepBy]);

  // 60fps damped spring wheel/arc carousel matching the curved radial track
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const stiffness = 135;
      const damping = 20;
      const diff = targetPosRef.current - currentPosRef.current;
      const accel = diff * stiffness - velocityRef.current * damping;

      velocityRef.current += accel * dt;
      currentPosRef.current += velocityRef.current * dt;

      if (
        !draggingRef.current.active &&
        Math.abs(velocityRef.current) < 0.08 &&
        Math.abs(diff) < 0.08
      ) {
        const nearest = Math.round(targetPosRef.current);
        targetPosRef.current += (nearest - targetPosRef.current) * 0.08;
      }

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const cardHeight = containerRef.current?.clientHeight || 400;
      const cardWidth = cardHeight * (2 / 3);
      const gap = Math.max(38, Math.min(118, vw * 0.078));
      const tileStep = cardWidth + gap;
      const pos = currentPosRef.current;
      const scrollVelocityTilt = Math.max(-2.5, Math.min(2.5, -velocityRef.current * 0.6));

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let offset = (i - pos) % total;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const absOff = Math.abs(offset);
        const xPx = offset * tileStep;
        const arcDropY = Math.pow(offset, 2) * 20;
        const rotateDeg = offset * 5.0 + scrollVelocityTilt;
        const opacity = absOff > 2.65 ? Math.max(0, 1 - (absOff - 2.65) * 3) : 1;

        el.style.transform = `translate3d(${xPx}px, ${arcDropY}px, 0) rotate(${rotateDeg}deg)`;
        el.style.opacity = `${opacity}`;
        el.style.zIndex = `${Math.round(20 - absOff * 4)}`;
        el.style.pointerEvents = absOff < 2.4 ? 'auto' : 'none';
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    draggingRef.current.lastX = e.clientX;
    draggingRef.current.moved += Math.abs(dx);
    targetPosRef.current -= dx / 310;
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const handleEnterPlay = useCallback(
    (route: RouteId) => {
      setClosingRoute(route);
      onNavigate(route);
    },
    [onNavigate],
  );

  const handleCardClick = (route: RouteId, idx: number) => {
    if (draggingRef.current.moved > 10) return;
    const selectedPlay = PLAYS.find((p) => p.route === route);
    if (!selectedPlay) return;

    // If this play is already spotlighted in the hero, clicking enters its dedicated playbill page
    if (previewPlay?.route === route) {
      handleEnterPlay(route);
      return;
    }

    // Otherwise smoothly center this play in the radial arc and dynamically transform the hero stage
    soundEngine.playSoftClick();
    soundEngine.setChapterTone(selectedPlay.ambientFreq);
    rotateToIndex(idx);
    onPreviewPlay(selectedPlay);
  };

  return (
    <main className="h-[100dvh] max-h-[100dvh] w-full flex flex-col items-center justify-between pt-5 sm:pt-7 pb-4 sm:pb-6 px-4 overflow-hidden relative select-none z-10">
      {/* Dynamic Hero Stage Region */}
      <div className="flex-1 min-h-0 w-full max-w-[1260px] px-2 sm:px-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!previewPlay ? (
            <motion.div
              key="overview-marquee"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <LogoStackedSvg className="w-full" />
              <p className="mt-3 sm:mt-4 font-ui uppercase tracking-[0.24em] text-[11px] sm:text-xs text-white/75">
                Clark Semmes · Six Funny Plays · Volume I · Click any play to transform the stage
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`hero-stage-${previewPlay.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full grid md:grid-cols-[1.28fr_0.72fr] gap-5 sm:gap-8 items-center"
            >
              {/* Left Stage Copy: Volume Metadata, Title, Description, Cast & Primary Action */}
              <div className="space-y-3 sm:space-y-4 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-[11px] sm:text-xs font-ui uppercase tracking-[0.2em] text-white/80">
                  <span className="text-[#F3E4C9]">Sunshine and Sinkholes</span>
                  <span aria-hidden="true">·</span>
                  <span>Six Funny Plays</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: previewPlay.theme.primary }}>
                    {previewPlay.playNumber}
                  </span>
                </div>

                <h1
                  className="font-display font-semibold uppercase text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.88] tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]"
                  style={{ color: previewPlay.theme.primary }}
                >
                  {previewPlay.title}
                </h1>

                <p className="font-editorial text-sm sm:text-base lg:text-[1.08rem] text-white/92 leading-relaxed max-w-2xl mx-auto md:mx-0 line-clamp-3">
                  {previewPlay.summary}
                </p>

                <div className="hidden sm:block space-y-1 max-w-2xl">
                  {previewPlay.settingText && (
                    <p className="font-editorial italic text-xs sm:text-[13px] text-white/78 truncate">
                      Setting: {previewPlay.settingText}
                    </p>
                  )}
                  {previewPlay.featuredCast && previewPlay.featuredCast.length > 0 && (
                    <p className="font-ui uppercase tracking-[0.12em] text-[11px] text-white/70 truncate">
                      Cast: {previewPlay.featuredCast.slice(0, 6).join(' · ')}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <button
                    type="button"
                    onClick={() => handleEnterPlay(previewPlay.route)}
                    className="tsd-pill-btn text-xs sm:text-sm px-6 py-2 inline-flex items-center gap-2.5 cursor-pointer bg-black/55 backdrop-blur-sm"
                    style={{ borderColor: previewPlay.theme.primary }}
                  >
                    <span>Enter Stage · Read Play</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSoftClick();
                      onPreviewPlay(null);
                    }}
                    className="inline-flex items-center gap-1.5 font-ui uppercase tracking-[0.16em] text-[11px] sm:text-xs text-white/70 hover:text-white transition-colors px-2 py-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>All Plays Overview</span>
                  </button>
                </div>
              </div>

              {/* Right Stage Vignette: Scene Illustration + Setting Cue */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:flex flex-col items-end justify-center"
              >
                <button
                  type="button"
                  onClick={() => handleEnterPlay(previewPlay.route)}
                  className="group relative w-full max-w-[330px] aspect-[16/10] rounded-2xl overflow-hidden border bg-black/75 shadow-[0_24px_60px_rgba(0,0,0,0.85)] cursor-pointer text-left"
                  style={{ borderColor: `${previewPlay.theme.primary}88` }}
                >
                  <img
                    src={previewPlay.heroVisualImage ?? previewPlay.posterImage}
                    alt={`${previewPlay.title} stage preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 space-y-0.5">
                    <span
                      className="block font-ui uppercase tracking-[0.16em] text-[10px]"
                      style={{ color: previewPlay.theme.primary }}
                    >
                      Stage Setting · {previewPlay.venue}
                    </span>
                    <span className="block font-editorial text-xs text-white/85 truncate">
                      {previewPlay.subtitle}
                    </span>
                  </div>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Curved Radial Arc Playbill Carousel */}
      <section
        ref={containerRef}
        aria-label="Playbills carousel"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full h-[43dvh] sm:h-[46dvh] max-h-[27rem] shrink-0 flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing mt-2"
      >
        {/* Previous Circular Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            stepBy(-1);
          }}
          aria-label="Previous playbill"
          className="absolute left-3 sm:left-6 top-[56%] -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/90 hover:bg-[#d1494b] flex items-center justify-center transition-all duration-150 hover:scale-110 cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 text-white" strokeWidth={1.75} />
        </button>

        {/* Continuous Radial Arc Track */}
        <div className="relative w-full h-full flex items-center justify-center">
          {CAROUSEL_DESTINATIONS.map((item, idx) => {
            const isHovered = hoveredRoute === item.route;
            const isSelected = previewPlay?.route === item.route;
            const isClosing = closingRoute === item.route;
            const hasErr = imgErrors[item.route];

            return (
              <div
                key={item.route}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="absolute h-full aspect-[2/3] will-change-transform"
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(item.route, idx)}
                  onMouseEnter={() => setHoveredRoute(item.route)}
                  onMouseLeave={() => setHoveredRoute(null)}
                  className="relative w-full h-full overflow-hidden cursor-pointer block focus-visible:outline-2 focus-visible:outline-white bg-[#0b0b0f] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                >
                  {!hasErr ? (
                    <img
                      src={item.posterImage}
                      alt={item.title}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((p) => ({ ...p, [item.route]: true }))}
                      className="w-full h-full object-cover transition-transform duration-500"
                      style={{
                        transform: isHovered || isSelected ? 'scale(1.03)' : 'scale(1)',
                      }}
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{
                        background: `linear-gradient(160deg, ${item.theme.primary}33 0%, #09090b 80%)`,
                      }}
                    />
                  )}

                  {/* Subtle bottom readability fade for floating label + condensed title */}
                  <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-black/82 via-black/30 to-transparent pointer-events-none" />

                  {/* Colored SVG Curtain Mask Border on Hover / Active / Closing */}
                  <svg
                    className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-200 ${
                      isHovered || isSelected || isClosing ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <defs>
                      <mask id={`tile-mask-${item.route}`}>
                        <rect width="100%" height="100%" fill="white" />
                        <rect
                          fill="black"
                          x={isClosing ? '50%' : '0%'}
                          y="0%"
                          width={isClosing ? '0%' : '100%'}
                          height="100%"
                          rx="1.6rem"
                          ry="1.6rem"
                          stroke="white"
                          strokeWidth="0.5rem"
                          className="transition-all duration-700 ease-[cubic-bezier(0.86,0,0.07,1)]"
                        />
                      </mask>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={item.theme.primary}
                      mask={`url(#tile-mask-${item.route})`}
                    />
                  </svg>

                  {/* Unboxed Handwritten Comic Label + Bold Condensed Title */}
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 sm:pb-8 px-4 pointer-events-none">
                    <span
                      className={`font-comic text-white text-lg sm:text-xl leading-none mb-1.5 transition-transform duration-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] ${
                        isHovered || isSelected ? '-translate-y-1' : ''
                      }`}
                    >
                      {isSelected ? 'On Stage · Click to Open' : item.labelTag}
                    </span>

                    <div
                      className="font-display font-semibold uppercase text-2xl sm:text-4xl leading-[0.92] text-center tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
                      style={{ color: item.theme.primary }}
                    >
                      {item.title}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Next Circular Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            stepBy(1);
          }}
          aria-label="Next playbill"
          className="absolute right-3 sm:right-6 top-[56%] -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/90 hover:bg-[#d1494b] flex items-center justify-center transition-all duration-150 hover:scale-110 cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-5 h-5 text-white" strokeWidth={1.75} />
        </button>
      </section>
    </main>
  );
};
