import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_THEATER_BACKDROP, HERO_THEATER_VIDEO } from '../data/chapters';
import { PlayData } from '../types/story';
import { PlayStageEffects } from './PlayStageEffects';

interface TheaterBackdropProps {
  dimmed: boolean;
  activePlay?: PlayData | null;
}

export const TheaterBackdrop: React.FC<TheaterBackdropProps> = ({
  dimmed,
  activePlay = null,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failedSrcs, setFailedSrcs] = React.useState<Record<string, boolean>>({});

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (dimmed) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  }, [dimmed]);

  const activeBackdropSrc =
    activePlay?.backdropImage && !failedSrcs[activePlay.backdropImage]
      ? activePlay.backdropImage
      : activePlay?.posterImage && !failedSrcs[activePlay.posterImage]
        ? activePlay.posterImage
        : null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-700 ease-out ${
        dimmed ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Persistent cinema theater auditorium video base */}
      <video
        ref={videoRef}
        src={HERO_THEATER_VIDEO}
        poster={HERO_THEATER_BACKDROP}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center"
      />

      {/* Dynamic Play Stage Backdrop Cross-Fade when a playbill is selected on Homepage */}
      <AnimatePresence mode="wait">
        {activePlay && (
          <motion.div
            key={activePlay.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {activeBackdropSrc ? (
              <motion.img
                src={activeBackdropSrc}
                alt={`${activePlay.title} setting stage backdrop`}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() =>
                  setFailedSrcs((prev) => ({ ...prev, [activeBackdropSrc]: true }))
                }
                initial={{ scale: 1.07 }}
                animate={{ scale: 1.02 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover object-center opacity-85"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at 50% 24%, ${activePlay.theme.primary}55 0%, ${activePlay.theme.secondary}38 42%, rgba(5,5,9,0.88) 88%)`,
                  }}
                />
                {activePlay.posterImage && !failedSrcs[activePlay.posterImage] && (
                  <img
                    src={activePlay.posterImage}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSrcs((prev) => ({ ...prev, [activePlay.posterImage]: true }))
                    }
                    className="w-full h-full object-cover object-center opacity-28 blur-2xl scale-125 saturate-150"
                  />
                )}
              </>
            )}

            {/* Theme tint blending the auditorium curtains with the selected play's world */}
            <div
              className="absolute inset-0 mix-blend-soft-light opacity-55"
              style={{
                background: `radial-gradient(circle at 50% 30%, ${activePlay.theme.primary} 0%, transparent 72%)`,
              }}
            />

            {/* Continuous GPU-friendly atmospheric animation matching this play's story */}
            <PlayStageEffects
              atmosphere={activePlay.heroAtmosphere}
              accentColor={activePlay.theme.primary}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Balanced theater scrim preserving auditorium depth & guaranteed readable contrast */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activePlay
            ? 'bg-gradient-to-b from-black/70 via-black/38 to-black/82'
            : 'bg-gradient-to-b from-black/55 via-black/15 to-black/75'
        }`}
      />
    </div>
  );
};
