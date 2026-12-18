import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { CinematicPreloader } from './components/CinematicPreloader';
import { FloatingHeader } from './components/FloatingHeader';
import { InvitationLightboxModal } from './components/InvitationLightboxModal';
import { HeroScene } from './sections/HeroScene';
import { StoryScene } from './sections/StoryScene';
import { PrincessShowcaseScene } from './sections/PrincessShowcaseScene';
import { GrandInvitationScene } from './sections/GrandInvitationScene';
import { EventDetailsScene } from './sections/EventDetailsScene';
import { SpiritualFamilySection } from './sections/SpiritualFamilySection';
import { ClosingScene } from './sections/ClosingScene';
import { ambientPlayer } from './utils/ambientAudio';
import { useLanguage } from './i18n/LanguageProvider';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showCurtain, setShowCurtain] = useState(true);
  const [isInvitationViewerOpen, setIsInvitationViewerOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const { isSwitching } = useLanguage();

  const handlePreloaderComplete = useCallback(() => {
    setShowCurtain(false);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (isInvitationViewerOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isInvitationViewerOpen]);

  const handleToggleMusic = () => {
    const playing = ambientPlayer.toggle();
    setIsMusicPlaying(playing);
  };

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Luxury Golden Lotus & Royal-Blue Cinematic Preloader */}
      <AnimatePresence>
        {showCurtain && (
          <CinematicPreloader key="cinematic-preloader" onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      <AtmosphereCanvas />
      <div aria-hidden="true" className="paper-grain-global pointer-events-none fixed inset-0 z-25" />

      <FloatingHeader
        isPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        onNavigate={handleNavigate}
      />

      <div
        className={`transition-opacity duration-[240ms] ease-out ${
          isSwitching ? 'opacity-65' : 'opacity-100'
        }`}
      >
        <main>
          <HeroScene
            ready={!showCurtain}
            onEnterStory={() => setIsInvitationViewerOpen(true)}
          />
          <StoryScene />
          <PrincessShowcaseScene />
          <GrandInvitationScene onOpenOriginal={() => setIsInvitationViewerOpen(true)} />
          <EventDetailsScene />
          <SpiritualFamilySection />
        </main>

        <ClosingScene />
      </div>

      <InvitationLightboxModal
        isOpen={isInvitationViewerOpen}
        onClose={() => setIsInvitationViewerOpen(false)}
      />
    </MotionConfig>
  );
}

export default App;
