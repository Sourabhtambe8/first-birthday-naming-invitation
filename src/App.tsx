import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { FloatingHeader } from './components/FloatingHeader';
import { HeroSection } from './sections/HeroSection';
import { PrincessIntroSection } from './sections/PrincessIntroSection';
import { TwoCelebrationsSection } from './sections/TwoCelebrationsSection';
import { EventDetailsSection } from './sections/EventDetailsSection';
import { BabyMemoriesSection } from './sections/BabyMemoriesSection';
import { ClosingInvitationSection } from './sections/ClosingInvitationSection';
import { ambientPlayer } from './utils/ambientAudio';
import { useLanguage } from './i18n/LanguageProvider';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const { isSwitching } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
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
      <AtmosphereCanvas />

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
          <HeroSection onScrollDown={() => handleNavigate('princess')} />
          <PrincessIntroSection />
          <TwoCelebrationsSection />
          <EventDetailsSection />
          <BabyMemoriesSection />
        </main>

        <ClosingInvitationSection />
      </div>
    </MotionConfig>
  );
}

export default App;
