import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PLAYS, THEME_MAP } from './data/chapters';
import { PlayData, RouteId } from './types/story';
import { soundEngine } from './utils/soundEngine';
import { SiteCurtainFrame } from './components/ExactSvgs';
import { TheaterBackdrop } from './components/TheaterBackdrop';
import { IntroCurtain } from './components/IntroCurtain';
import { HomePage } from './pages/HomePage';
import { PlayPage } from './pages/PlayPage';
import { AboutPage } from './pages/AboutPage';
import { PlaywrightPage } from './pages/PlaywrightPage';

function getInitialRoute(): RouteId {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname as RouteId;
  if (path in THEME_MAP) return path;
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(getInitialRoute);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [doorsClosed, setDoorsClosed] = useState<boolean>(false);
  const [curtainColor, setCurtainColor] = useState<string>(THEME_MAP['/'].primary);
  const [previewPlay, setPreviewPlay] = useState<PlayData | null>(null);

  const activeTheme = THEME_MAP[currentRoute];
  const isHome = currentRoute === '/';

  useEffect(() => {
    if (isHome && previewPlay) {
      setCurtainColor(previewPlay.theme.primary);
    } else {
      setCurtainColor(activeTheme.primary);
    }
  }, [activeTheme.primary, isHome, previewPlay]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname as RouteId;
      setCurrentRoute(nextPath in THEME_MAP ? nextPath : '/');
      if (nextPath !== '/') setPreviewPlay(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleStart = (withSound: boolean) => {
    soundEngine.setEnabled(withSound);
    if (withSound) {
      soundEngine.playDoorTransition();
    }
    setShowIntro(false);
  };

  const handleNavigate = useCallback(
    (targetRoute: RouteId) => {
      if (targetRoute === currentRoute) return;
      const targetColor = THEME_MAP[targetRoute].primary;
      setCurtainColor(targetColor);
      setDoorsClosed(true);
      soundEngine.playDoorTransition();

      window.setTimeout(() => {
        setCurrentRoute(targetRoute);
        if (targetRoute !== '/') {
          setPreviewPlay(null);
        }
        window.history.pushState({}, '', targetRoute);
        window.scrollTo({ top: 0, behavior: 'auto' });

        window.setTimeout(() => {
          setDoorsClosed(false);
        }, 240);
      }, 650);
    },
    [currentRoute],
  );

  const activePlay = PLAYS.find((p) => p.route === currentRoute);

  return (
    <div
      className="min-h-screen bg-black text-white relative"
      style={{
        ['--color-primary' as string]:
          isHome && previewPlay ? previewPlay.theme.primary : activeTheme.primary,
        ['--color-secondary' as string]:
          isHome && previewPlay ? previewPlay.theme.secondary : activeTheme.secondary,
      }}
    >
      {/* Dynamic Theater Stage & Play Environment Backdrop */}
      <TheaterBackdrop
        dimmed={!isHome && !showIntro}
        activePlay={isHome ? previewPlay : null}
      />

      {/* Full-viewport rounded curtain mask & sliding door transition frame */}
      <SiteCurtainFrame primaryColor={curtainColor} closed={doorsClosed} />

      <AnimatePresence>
        {showIntro && <IntroCurtain onStart={handleStart} />}
      </AnimatePresence>

      {/* Subtle back control only inside inner playbill pages */}
      {!isHome && (
        <div className="fixed top-4 left-5 z-40">
          <button
            type="button"
            onClick={() => handleNavigate('/')}
            className="tsd-pill-btn text-xs sm:text-[13px] px-4 py-1.5 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap bg-black/85"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        </div>
      )}

      <div className="relative z-10">
        {isHome && (
          <HomePage
            previewPlay={previewPlay}
            onPreviewPlay={setPreviewPlay}
            onNavigate={handleNavigate}
          />
        )}

        {activePlay && <PlayPage play={activePlay} onNavigate={handleNavigate} />}

        {currentRoute === '/about' && <AboutPage onNavigate={handleNavigate} />}

        {currentRoute === '/playwright' && <PlaywrightPage onNavigate={handleNavigate} />}
      </div>
    </div>
  );
}
