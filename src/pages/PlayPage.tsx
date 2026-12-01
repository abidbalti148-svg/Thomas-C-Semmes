import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PLAYS } from '../data/chapters';
import { PlayData, RouteId, SpeechBubble } from '../types/story';
import { AtmosphericSvgPanel } from '../components/AtmosphericSvgPanel';
import { PlayThemeBackdrop } from '../components/PlayThemeBackdrop';
import { soundEngine } from '../utils/soundEngine';

interface PlayPageProps {
  play: PlayData;
  onNavigate: (route: RouteId) => void;
}

const StageDialogueBubble: React.FC<{ bubble: SpeechBubble; accentColor: string }> = ({
  bubble,
  accentColor,
}) => {
  const isCue = bubble.variant === 'light';
  const alignClass =
    bubble.align === 'right'
      ? 'ml-auto'
      : bubble.align === 'center'
        ? 'mx-auto'
        : 'mr-auto';

  if (isCue) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4 }}
        className={`relative max-w-sm ${alignClass}`}
      >
        {bubble.speaker && (
          <span className="block font-ui uppercase tracking-wider text-[11px] text-white/75 mb-1 px-1">
            {bubble.speaker}
          </span>
        )}
        <div className="relative bg-white text-black rounded-2xl px-5 py-3 shadow-xl">
          <p className="font-editorial text-sm sm:text-base leading-snug">{bubble.text}</p>
          <svg
            viewBox="0 0 20 23"
            className={`absolute bottom-2 w-3.5 h-4 ${
              bubble.align === 'right' ? '-right-2.5 scale-x-[-1]' : '-left-2.5'
            }`}
            aria-hidden="true"
          >
            <path d="M0,11.5L20,0v23L0,11.5Z" fill="#ffffff" />
          </svg>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className={`max-w-md ${alignClass}`}
      style={{ ['--color-primary' as string]: accentColor }}
    >
      <div className="tsd-bubble px-6 py-4 bg-black/90 shadow-2xl">
        {bubble.speaker && (
          <span
            className="block font-ui uppercase tracking-wider text-[11px] mb-1"
            style={{ color: accentColor }}
          >
            {bubble.speaker}
          </span>
        )}
        <p className="font-comic text-2xl sm:text-[1.75rem] leading-tight text-white">
          {bubble.text}
        </p>
      </div>
    </motion.div>
  );
};

export const PlayPage: React.FC<PlayPageProps> = ({ play, onNavigate }) => {
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    soundEngine.setChapterTone(play.ambientFreq);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSelectedChoices({});
  }, [play]);

  const currentIdx = PLAYS.findIndex((p) => p.id === play.id);
  const nextDestination: { route: RouteId; label: string; title: string; color: string } =
    currentIdx >= 0 && currentIdx < PLAYS.length - 1
      ? {
          route: PLAYS[currentIdx + 1].route,
          label: PLAYS[currentIdx + 1].playNumber,
          title: PLAYS[currentIdx + 1].title,
          color: PLAYS[currentIdx + 1].theme.primary,
        }
      : {
          route: PLAYS[0].route,
          label: PLAYS[0].playNumber,
          title: PLAYS[0].title,
          color: PLAYS[0].theme.primary,
        };

  return (
    <article
      className="min-h-screen relative text-white pt-24 pb-32"
      style={{ ['--color-primary' as string]: play.theme.primary }}
    >
      <PlayThemeBackdrop play={play} />

      {/* Play Opener */}
      <header className="relative z-10 max-w-4xl mx-auto px-6 pt-10 pb-16 text-center space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-1.5"
        >
          <p className="font-spicy uppercase tracking-wide text-xl sm:text-2xl leading-none">
            <span className="text-[#F3E4C9]">SUNSHINE</span>{' '}
            <span className="text-white text-base sm:text-lg">AND</span>{' '}
            <span className="text-[#EB825C]">SINKHOLES</span>
          </p>
          <p className="font-ui uppercase tracking-[0.26em] text-xs sm:text-sm text-white/85 leading-tight">
            SIX FUNNY PLAYS
            <br />
            ABOUT FLORIDA
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-display font-semibold uppercase text-6xl sm:text-8xl tracking-tight leading-[0.92]"
          style={{ color: play.theme.primary }}
        >
          {play.title}
        </motion.h1>

        <p className="font-ui uppercase tracking-[0.14em] text-xs sm:text-sm text-white/80">
          {play.playNumber} · {play.credits}
        </p>

        {/* Clean Playbill Venue / Dates Strip */}
        <div className="max-w-2xl mx-auto pt-4 border-t border-white/15 grid sm:grid-cols-3 gap-4 text-left text-xs sm:text-sm font-editorial text-white/80">
          <div>
            <span
              className="block font-ui uppercase tracking-wider text-[11px] mb-1"
              style={{ color: play.theme.primary }}
            >
              Venue
            </span>
            {play.venue}
          </div>
          <div>
            <span
              className="block font-ui uppercase tracking-wider text-[11px] mb-1"
              style={{ color: play.theme.primary }}
            >
              Performances
            </span>
            {play.showDates}
          </div>
          <div>
            <span
              className="block font-ui uppercase tracking-wider text-[11px] mb-1"
              style={{ color: play.theme.primary }}
            >
              Box Office
            </span>
            {play.tickets}
          </div>
        </div>
      </header>

      {/* Optional Setting & Characters Playscript Sections */}
      {(play.settingText || (play.characters && play.characters.length > 0)) && (
        <div className="relative z-10 max-w-4xl mx-auto px-6 mb-20 space-y-12">
          {play.settingText && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/15 bg-black/80 p-6 sm:p-8 space-y-4 shadow-2xl"
            >
              <h2
                className="font-display font-semibold uppercase text-3xl sm:text-4xl tracking-tight"
                style={{ color: play.theme.primary }}
              >
                Setting
              </h2>
              <p className="font-editorial text-base sm:text-lg text-white/92 leading-relaxed">
                {play.settingText}
              </p>
            </motion.section>
          )}

          {play.characters && play.characters.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/15 bg-black/80 p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <h2
                className="font-display font-semibold uppercase text-3xl sm:text-4xl tracking-tight"
                style={{ color: play.theme.primary }}
              >
                Characters
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {play.characters.map((char) => (
                  <div
                    key={char.name}
                    className="rounded-xl border border-white/12 bg-white/[0.03] p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span
                        className="font-display font-bold uppercase text-xl tracking-wide"
                        style={{ color: play.theme.primary }}
                      >
                        {char.name}
                      </span>
                      <span className="font-ui uppercase text-xs tracking-wider text-white/65">
                        — {char.role}
                      </span>
                    </div>
                    <p className="font-editorial text-sm sm:text-[15px] text-white/88 leading-relaxed">
                      {char.bio}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {play.featuredGallery && play.featuredGallery.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {play.featuredGallery.map((item, idx) => (
                <div
                  key={item.imageSrc}
                  className={`rounded-2xl border-2 bg-[#F7EFE0] p-4 sm:p-5 flex items-center justify-center shadow-2xl overflow-hidden ${
                    idx === 0
                      ? 'sm:-rotate-1'
                      : idx === 2
                        ? 'sm:rotate-1'
                        : ''
                  }`}
                  style={{ borderColor: play.theme.primary }}
                >
                  <img
                    src={item.imageSrc}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[380px] object-contain mix-blend-multiply"
                  />
                </div>
              ))}
            </motion.section>
          )}
        </div>
      )}

      {/* Scrollytelling Scenes */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-24 sm:space-y-32">
        {play.scenes.map((scene, sceneIdx) => {
          const chosenId = selectedChoices[scene.id];
          const chosenOption = scene.interactiveChoice?.options.find((o) => o.id === chosenId);

          return (
            <section key={scene.id} className="space-y-10">
              {scene.narrationTop && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className={`max-w-2xl mx-auto space-y-5 text-center ${
                    play.backdropImage
                      ? 'bg-black/75 border border-white/12 rounded-2xl px-6 py-5'
                      : ''
                  }`}
                >
                  {scene.narrationTop.map((line, i) => (
                    <p
                      key={i}
                      className="font-editorial text-lg sm:text-[1.3rem] text-white/95 leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              )}

              {/* Playbill Poster / Atmospheric Stage Panel */}
              <motion.figure
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {(scene.panelType === 'poster' || scene.panelType === 'poster-detail') &&
                scene.imageSrc ? (
                  <div
                    className="relative mx-auto overflow-hidden rounded-2xl border border-white/15 bg-[#09090c]"
                    style={{
                      maxWidth:
                        scene.imageCrop === 'wide'
                          ? '760px'
                          : scene.imageCrop === 'landscape'
                            ? '600px'
                            : scene.imageCrop === 'square'
                              ? '540px'
                              : scene.imageCrop === 'close-upper'
                                ? '520px'
                                : '440px',
                      aspectRatio:
                        scene.imageCrop === 'wide'
                          ? undefined
                          : scene.imageCrop === 'landscape'
                            ? '4/3'
                            : scene.imageCrop === 'square'
                              ? '1/1'
                              : scene.imageCrop === 'close-upper'
                                ? '4/3'
                                : '2/3',
                    }}
                  >
                    {!imgErrors[scene.id] ? (
                      <img
                        src={scene.imageSrc}
                        alt={`${play.title} — ${scene.caption ?? `scene ${sceneIdx + 1}`}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((p) => ({ ...p, [scene.id]: true }))}
                        className={`w-full transition-transform duration-700 ${
                          scene.imageCrop === 'wide'
                            ? 'h-auto object-contain'
                            : scene.imageCrop === 'close-upper'
                              ? 'h-full object-cover object-top scale-105'
                              : 'h-full object-cover object-center'
                        }`}
                      />
                    ) : (
                      <AtmosphericSvgPanel
                        motif="spotlight-curtain"
                        accentColor={play.theme.primary}
                      />
                    )}
                    {scene.caption && (
                      <figcaption className="sr-only">{scene.caption}</figcaption>
                    )}
                  </div>
                ) : (
                  <AtmosphericSvgPanel
                    motif={scene.svgMotif ?? 'spotlight-curtain'}
                    accentColor={play.theme.primary}
                  />
                )}
              </motion.figure>

              {/* Dialogue & Stage Cue Bubbles */}
              {scene.bubbles && scene.bubbles.length > 0 && (
                <div className="space-y-6">
                  {scene.bubbles.map((b) => (
                    <StageDialogueBubble
                      key={b.id}
                      bubble={b}
                      accentColor={play.theme.primary}
                    />
                  ))}
                </div>
              )}

              {scene.narrationBottom && (
                <div className="max-w-xl mx-auto space-y-5 text-center">
                  {scene.narrationBottom.map((line, i) => (
                    <p
                      key={i}
                      className="font-editorial text-lg sm:text-[1.3rem] text-white/95 leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {/* Interactive Stage Moment Choice */}
              {scene.interactiveChoice && (
                <div className="max-w-2xl mx-auto py-6 space-y-6 text-center">
                  <p
                    className="font-display uppercase text-2xl sm:text-3xl leading-tight"
                    style={{ color: play.theme.primary }}
                  >
                    {scene.interactiveChoice.prompt}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {scene.interactiveChoice.options.map((opt) => {
                      const active = chosenId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playSoftClick();
                            setSelectedChoices((prev) => ({ ...prev, [scene.id]: opt.id }));
                          }}
                          className={`tsd-pill-btn text-xs sm:text-sm px-5 py-2 cursor-pointer ${
                            active ? 'bg-white !text-black' : ''
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: play.theme.primary,
                                  borderColor: play.theme.primary,
                                }
                              : undefined
                          }
                        >
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {chosenOption && (
                    <motion.p
                      key={chosenOption.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-editorial italic text-base sm:text-lg text-white/85 max-w-lg mx-auto pt-2"
                    >
                      {chosenOption.reflection}
                    </motion.p>
                  )}
                </div>
              )}
            </section>
          );
        })}

        {/* Next Play Curtain Doorway */}
        <footer className="pt-16 text-center space-y-8 border-t border-white/10">
          <p className="font-editorial italic text-xl sm:text-2xl text-white/85 max-w-xl mx-auto leading-relaxed">
            “{play.closingReflection}”
          </p>

          <button
            type="button"
            onClick={() => onNavigate(nextDestination.route)}
            className="tsd-pill-btn text-sm sm:text-base px-8 py-3 inline-flex items-center gap-3 cursor-pointer"
            style={{ borderColor: nextDestination.color }}
          >
            <span>Next: {nextDestination.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </footer>
      </div>
    </article>
  );
};
