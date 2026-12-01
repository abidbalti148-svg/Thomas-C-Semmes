import React from 'react';
import { ArrowRight, Ticket } from 'lucide-react';
import { PLAYS } from '../data/chapters';
import { RouteId } from '../types/story';
import { Cinematic3DBackdrop } from '../components/Cinematic3DBackdrop';

interface PlaywrightPageProps {
  onNavigate: (route: RouteId) => void;
}

export const PlaywrightPage: React.FC<PlaywrightPageProps> = ({ onNavigate }) => {
  return (
    <main className="min-h-screen relative text-white pt-24 pb-28 px-6">
      <Cinematic3DBackdrop
        imageSrc="/assets/aistudio/image_6__4__eb89f338.png"
        primaryColor="#d1494b"
        secondaryColor="#8b1e20"
        atmosphere="stage-curtain"
        alt="Clark Semmes Playwright 3D stage backdrop"
      />
      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="space-y-6 border-b border-white/15 pb-10">
          <div className="inline-flex items-center gap-2 font-ui uppercase tracking-[0.2em] text-xs font-semibold text-[#EB825C]">
            <Ticket className="w-4 h-4" />
            SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS ABOUT FLORIDA · VOLUME I
          </div>
          <h1 className="font-spicy uppercase text-4xl sm:text-6xl text-[#F3E4C9] leading-none">
            Clark Semmes
          </h1>

          <div className="grid md:grid-cols-[280px_1fr] gap-6 items-center pt-2">
            <img
              src="/assets/aistudio/image_6bc72a50.png"
              alt="Clark Semmes"
              referrerPolicy="no-referrer"
              className="w-full h-[240px] object-cover rounded-xl border border-white/15 shadow-xl"
            />
            <p className="font-editorial text-base sm:text-lg text-white/90 leading-relaxed rounded-xl bg-black/65 p-5 border border-white/10">
              Clark Semmes writes plays brimming with sheer giddy fun wrapped in the Florida Man
              mystique. No barriers exist for Clark’s creative and nutty conjurings. From wild and
              vivid characters to the fantastical and imaginative storylines, his quick plays bring
              total delight. Both amateurs and professionals can dig into the over-the-top space
              aliens, alligator mutants, misguided pirates, transplants courtesy of the witness
              protection program, and on and on. From neighborhood theater folk who say “let’s put
              on a play” to storied community theaters, these plays set the stage for outrageous
              goofiness that actors, directors, designers and the audience love.
            </p>
          </div>
        </header>

        <section className="space-y-5">
          {PLAYS.map((play) => (
            <div
              key={play.id}
              className="p-6 rounded-xl border border-white/15 bg-[#09090b]/85 space-y-4 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span
                    className="font-display uppercase tracking-[0.16em] text-xs font-semibold"
                    style={{ color: play.theme.primary }}
                  >
                    {play.playNumber} · {play.credits}
                  </span>
                  <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-white">
                    {play.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(play.route)}
                  className="tsd-pill-btn text-xs px-4 py-1.5 inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ borderColor: play.theme.primary }}
                >
                  <span>Read play</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="font-editorial text-sm text-white/80">
                {play.venue} · {play.showDates}
              </p>

              <ul className="space-y-1.5 font-editorial text-sm sm:text-base text-white/80 list-disc pl-5">
                {play.productionNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
};
