import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  GoldenLotusDivider,
  SoftCloudLayer,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export const StoryScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-line', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-lines-wrap',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.story-mask-photo',
        {
          clipPath: 'inset(18% 12% 18% 12% round 180px)',
          scale: 1.07,
          opacity: 0.25,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          scale: 1,
          opacity: 1,
          duration: 1.25,
          stagger: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-photos-grid',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.to('.story-parallax-slow', {
        y: -32,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.story-scroll-zoom',
        { scale: 1.07 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-photos-grid',
            start: 'top 90%',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#FFFFFF] to-[#F0F6FF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
    >
      <SoftCloudLayer className="pointer-events-none absolute top-0 left-0 w-full opacity-80 animate-cloud-slow" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#0F3D8A]/25 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#0F3D8A] shadow-sm">
            {t.story.eyebrow}
          </span>

          <h2 className="mt-5 font-mr-serif text-2xl sm:text-4xl font-bold leading-relaxed text-[#082356]">
            {t.story.heading}
          </h2>
          <GoldenLotusDivider className="mt-4" />
        </div>

        {/* Poetic Line-by-Line Reveal + Organic Framed Photos */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Photos Collage */}
          <div className="story-photos-grid relative lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Primary Organic Frame: 10-month cake celebration */}
            <div className="relative">
              <TiltCard maxTilt={5} className="rounded-[28px]">
                <div className="story-mask-photo royal-double-frame overflow-hidden rounded-[28px] bg-white p-2 shadow-[0_24px_55px_-14px_rgba(8,35,86,0.22)]">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-[20px]">
                    <img
                      src={INVITATION_DATA.assets.babyCake10m}
                      alt={t.story.photo1Alt}
                      loading="lazy"
                      className="story-scroll-zoom h-full w-full object-cover object-[50%_26%] transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3 pt-3 pb-2 text-center">
                    <p className="font-mr-serif text-sm font-semibold text-[#0F3D8A]">
                      {t.story.photo1Title}
                    </p>
                    <p className="font-en-editorial italic text-xs text-[#2568CC]">
                      {t.story.photo1Subtitle}
                    </p>
                  </div>
                </div>
              </TiltCard>
              <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-7 -left-6 w-24 sm:w-28" />
            </div>

            {/* Secondary Offset Parallax Frame: Crawling photo */}
            <div className="story-parallax-slow relative sm:mt-14">
              <TiltCard maxTilt={5} className="rounded-t-[140px] rounded-b-[28px]">
                <div className="story-mask-photo royal-double-frame overflow-hidden rounded-t-[140px] rounded-b-[28px] bg-white p-2 shadow-[0_24px_55px_-14px_rgba(8,35,86,0.22)]">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[132px] rounded-b-[20px]">
                    <img
                      src={INVITATION_DATA.assets.babyCrawling}
                      alt={t.story.photo2Alt}
                      loading="lazy"
                      className="story-scroll-zoom h-full w-full object-cover object-[52%_36%] scale-[1.08] transition-transform duration-700 hover:scale-[1.11]"
                    />
                  </div>
                  <div className="px-3 pt-3 pb-2 text-center">
                    <p className="font-mr-serif text-sm font-semibold text-[#0F3D8A]">
                      {t.story.photo2Title}
                    </p>
                    <p className="font-en-editorial italic text-xs text-[#2568CC]">
                      {t.story.photo2Subtitle}
                    </p>
                  </div>
                </div>
              </TiltCard>
              <WhiteBlueFloralCluster flip className="pointer-events-none absolute -top-6 -right-6 w-24 sm:w-28" />
            </div>
          </div>

          {/* Right: Poetic Line-by-Line Storytelling */}
          <div className="paper-card-surface story-lines-wrap relative lg:col-span-5 flex flex-col justify-center space-y-5 overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-white/95 p-7 sm:p-10 shadow-[0_24px_55px_-15px_rgba(8,35,86,0.16)] backdrop-blur-md">
            <div
              className={`text-2xl sm:text-4xl text-[#1752B5] ${
                language === 'en' ? 'font-en-script' : 'font-mr-serif font-bold'
              }`}
            >
              {t.story.cardScript}
            </div>

            <div className="space-y-3 border-l-2 border-[#0F3D8A]/50 pl-5">
              {t.story.poeticLines.map((line, idx) => (
                <p
                  key={idx}
                  className="story-line font-mr-serif text-xl sm:text-2xl font-medium leading-relaxed text-[#082356]"
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="story-line pt-2 font-mr-sans text-sm sm:text-base leading-relaxed text-[#0B2E6B]/80">
              {t.story.paragraph}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
