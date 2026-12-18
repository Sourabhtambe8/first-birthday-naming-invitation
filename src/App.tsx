import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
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
  const { t, isSwitching } = useLanguage();

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCurtain(false), 950);
    return () => window.clearTimeout(timer);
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
      {/* Brief Luminous Baby Blue & White Page-Loading Curtain */}
      {showCurtain && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#CBE5FF] via-[#EAF4FF] to-[#FFFFFF] text-[#0F4094] transition-opacity duration-700"
        >
          <div className="h-14 w-14 rounded-full border-2 border-[#7EC0FF] border-t-[#1554B8] animate-spin shadow-[0_0_24px_rgba(126,192,255,0.45)]" />
          <p className="mt-4 font-mr-serif text-xl font-bold text-[#0F4094]">
            {t.curtain.greeting}
          </p>
          <p className="mt-1 font-en-editorial italic text-sm text-[#1E6AE0]">
            {t.curtain.loading}
          </p>
        </div>
      )}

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
          <HeroScene onEnterStory={() => setIsInvitationViewerOpen(true)} />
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
