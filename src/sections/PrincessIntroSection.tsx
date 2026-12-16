import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider, DelicateFloralSprig } from '../components/BotanicalOrnament';

gsap.registerPlugin(ScrollTrigger);

export const PrincessIntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const decorRef = useRef<HTMLDivElement | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !decorRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(decorRef.current, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="princess"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFDF8] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetrical Large Portrait Column */}
          <div className="relative lg:col-span-6">
            <div ref={decorRef} aria-hidden="true" className="pointer-events-none absolute -top-8 -left-6 z-0 w-28 sm:w-36 opacity-85">
              <DelicateFloralSprig />
            </div>

            <motion.div
              initial={{ clipPath: 'inset(12% 8% 12% 8% round 24px)', opacity: 0.25 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden rounded-3xl bg-[#FBEAF0] p-2.5 sm:p-3 border border-[#D6B477]/35 editorial-photo-shadow"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <img
                  src={INVITATION_DATA.assets.princessPortrait}
                  alt={t.princess.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[52%_38%]"
                />
              </div>
            </motion.div>

            {/* Small Decorative Birthday Detail */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="relative z-20 -mt-8 ml-auto mr-4 sm:mr-6 w-fit rounded-2xl border border-[#D6B477]/50 bg-[#FFFDF8] px-5 py-3 shadow-[0_14px_34px_-12px_rgba(73,52,61,0.16)]"
            >
              <div className="flex items-center gap-3">
                <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#D6B477]">
                  {t.princess.detailBadge}
                </span>
                <span className="h-6 w-[1px] bg-[#D6B477]/45" aria-hidden="true" />
                <span
                  className={`text-xs sm:text-sm font-medium text-[#49343D] ${
                    language === 'mr' ? 'font-mr' : 'font-body'
                  }`}
                >
                  {t.princess.detailCaption}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Editorial Typography & Introduction Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
            >
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#806D75]">
                {t.princess.sectionLabel}
              </p>
              <h2
                className={`mt-2.5 text-[30px] sm:text-4xl lg:text-[48px] font-semibold leading-[1.16] text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.princess.heading}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="pt-1"
            >
              <div
                className={`text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial italic'
                }`}
              >
                {t.princess.babyName}
              </div>
              <p
                className={`mt-1.5 text-sm sm:text-base text-[#806D75] ${
                  language === 'mr' ? 'font-mr' : 'font-editorial italic'
                }`}
              >
                {t.princess.nameSubtext}
              </p>
              <ChampagneDivider className="mt-5 !justify-start" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.24 }}
              className={`space-y-4 text-[15px] sm:text-[17px] leading-relaxed text-[#49343D]/90 ${
                language === 'mr' ? 'font-mr' : 'font-body'
              }`}
            >
              <p>{t.princess.introParagraph1}</p>
              <p className="text-[#806D75]">{t.princess.introParagraph2}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
