import React from 'react';
import { PLAYS } from '../data/chapters';
import { RouteId } from '../types/story';
import { Cinematic3DBackdrop } from '../components/Cinematic3DBackdrop';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <main className="min-h-screen relative text-white pt-28 pb-32 px-6">
      <Cinematic3DBackdrop
        imageSrc="/assets/aistudio/image_6__4__eb89f338.png"
        primaryColor="#EB825C"
        secondaryColor="#8b1e20"
        atmosphere="stage-curtain"
        alt="Sunshine and Sinkholes 3D stage backdrop"
      />
      <div className="relative z-10 max-w-3xl mx-auto space-y-14">
        <header className="text-center space-y-4">
          <div className="space-y-1">
            <p className="font-spicy uppercase tracking-wide text-xl sm:text-2xl">
              <span className="text-[#F3E4C9]">SUNSHINE</span>{' '}
              <span className="text-white text-base sm:text-lg">AND</span>{' '}
              <span className="text-[#EB825C]">SINKHOLES</span>
            </p>
            <p className="font-ui uppercase tracking-[0.26em] text-xs sm:text-sm text-white/85">
              SIX FUNNY PLAYS ABOUT FLORIDA · VOLUME I
            </p>
          </div>
          <h1 className="font-spicy uppercase text-5xl sm:text-7xl text-[#EB825C] leading-[0.95]">
            Clark Semmes
          </h1>
        </header>

        <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#09090c]/90 shadow-2xl">
          <img
            src="/assets/aistudio/image_6bc72a50.png"
            alt="Clark Semmes smiling outdoors wearing a cycling helmet against forested hills"
            referrerPolicy="no-referrer"
            className="w-full max-h-[480px] object-cover object-center"
          />
        </figure>

        <section className="max-w-2xl mx-auto space-y-6 rounded-2xl border border-white/12 bg-black/75 p-6 sm:p-8 font-editorial text-base sm:text-lg text-white/90 leading-relaxed shadow-2xl">
          <p>
            Clark Semmes writes plays brimming with sheer giddy fun wrapped in the Florida Man
            mystique. No barriers exist for Clark’s creative and nutty conjurings. From wild and
            vivid characters to the fantastical and imaginative storylines, his quick plays bring
            total delight.
          </p>
          <p>
            Both amateurs and professionals can dig into the over-the-top space aliens, alligator
            mutants, misguided pirates, transplants courtesy of the witness protection program, and
            on and on. From neighborhood theater folk who say “let’s put on a play” to storied
            community theaters, these plays set the stage for outrageous goofiness that actors,
            directors, designers and the audience love.
          </p>
        </section>

        <section className="max-w-2xl mx-auto space-y-4 pt-6 border-t border-white/15">
          <h3 className="font-ui uppercase tracking-wider text-xs text-[#EB825C]">
            Explore all playbills
          </h3>
          <div className="flex flex-wrap gap-3">
            {PLAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onNavigate(p.route)}
                className="tsd-pill-btn text-xs sm:text-sm px-4 py-1.5 cursor-pointer"
                style={{ borderColor: p.theme.primary }}
              >
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
