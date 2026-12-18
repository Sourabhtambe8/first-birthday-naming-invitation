import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  DharmaWheelWatermark,
  GoldenLotusDivider,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';

gsap.registerPlugin(ScrollTrigger);

export const SpiritualFamilySection: React.FC = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stupa-parallax-banner',
        { y: 18, scale: 1.04 },
        {
          y: -6,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.stupa-parallax-banner',
            start: 'top 95%',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="family"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#EBF5FF] to-[#D6EAFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-[#0F4094]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Part A: Respectful Buddhist Spiritual Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="paper-card-surface relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#FFFFFF] to-[#F4FAFF] p-7 sm:p-12 text-center shadow-[0_26px_60px_-18px_rgba(22,85,188,0.18)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1E6AE0]/[0.05]"
          >
            <DharmaWheelWatermark className="h-80 w-80" />
          </div>

          <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-6 -left-6 w-28 opacity-85" />
          <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-6 -right-6 w-28 opacity-85" />

          <div className="relative z-10">
            <p className="font-mr-serif text-lg sm:text-xl font-bold text-[#1554B8]">
              {t.family.spiritualGreeting}
            </p>
            <p className="mt-1 font-en-editorial italic text-sm text-[#1E6AE0]">
              {t.family.spiritualSubtitle}
            </p>
            <GoldenLotusDivider className="mt-3" />

            {/* Lord Buddha & Dr. Babasaheb Ambedkar Respectful Portraits */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
              <div className="flex flex-col items-center">
                <div className="h-32 w-32 sm:h-40 sm:w-40">
                  <img
                    src={INVITATION_DATA.assets.buddha}
                    alt={t.family.buddhaCaption}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(15,64,148,0.18)]"
                  />
                </div>
                <p className="mt-2 font-mr-serif text-sm sm:text-base font-semibold text-[#0F4094]">
                  {t.family.buddhaCaption}
                </p>
              </div>

              {/* Bhante Blessing Centerpiece */}
              <div className="flex flex-col items-center">
                <div className="inline-block rounded-full border border-white bg-royal-ribbon px-6 py-1.5 font-mr-serif text-sm sm:text-base font-bold text-white shadow-md">
                  {t.family.bhanteBadge}
                </div>
                <div className="mt-3 rounded-2xl border border-[#A9D6FF] bg-white px-6 py-3 shadow-sm">
                  <p className="font-en-display text-base sm:text-xl font-semibold tracking-wide text-[#0F4094]">
                    {t.family.bhanteName}
                  </p>
                </div>
                <p className="mt-2 font-mr-sans text-xs text-[#1E6AE0]">
                  {t.family.bhanteSubtext}
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="h-32 w-32 sm:h-40 sm:w-40">
                  <img
                    src={INVITATION_DATA.assets.ambedkar}
                    alt={t.family.ambedkarCaption}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(15,64,148,0.18)]"
                  />
                </div>
                <p className="mt-2 font-mr-serif text-sm sm:text-base font-semibold text-[#0F4094]">
                  {t.family.ambedkarCaption}
                </p>
              </div>
            </div>

            {/* Chaitya / Stupa Artwork — Transparent Cutout, Borderless, Full Responsive Width */}
            <div className="-mx-7 -mb-7 sm:-mx-12 sm:-mb-12 mt-8 sm:mt-10 overflow-hidden">
              <img
                src={INVITATION_DATA.assets.stupa}
                alt={t.family.stupaAlt}
                loading="lazy"
                className="stupa-parallax-banner block w-full h-auto will-change-transform"
              />
            </div>
          </div>
        </motion.div>

        {/* Part B: Family Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#7EC0FF]/70 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
            {t.family.familyEyebrow}
          </span>
          <h2 className="mt-3 font-mr-serif text-2xl sm:text-3xl font-bold text-[#0F4094]">
            {t.family.familyHeading}
          </h2>
          <p className="mt-1 font-en-editorial italic text-base sm:text-lg text-[#1E6AE0]">
            {t.family.familySubtitle}
          </p>

          <div className="mt-8 space-y-6">
            {/* Parents */}
            <div className="royal-double-frame mx-auto max-w-2xl rounded-3xl bg-white p-6">
              <div className="inline-block rounded-full bg-royal-ribbon px-6 py-1 font-mr-serif text-sm sm:text-base font-bold text-white shadow">
                {t.family.parentsTitle}
              </div>
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 font-mr-serif text-lg sm:text-xl font-semibold text-[#0F4094]">
                <span>{t.family.parents[0]}</span>
                <span className="hidden sm:inline text-[#7EC0FF]" aria-hidden="true">
                  |
                </span>
                <span>{t.family.parents[1]}</span>
              </div>
            </div>

            {/* Grandparents */}
            <div className="royal-double-frame mx-auto max-w-3xl rounded-3xl bg-white p-6">
              <div className="inline-block rounded-full bg-royal-ribbon px-6 py-1 font-mr-serif text-sm sm:text-base font-bold text-white shadow">
                {t.family.grandparentsTitle}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:divide-x sm:divide-[#CDE7FF]">
                <div className="space-y-1 font-mr-serif text-base sm:text-lg font-medium text-[#0F4094]">
                  {t.family.grandparentsLeft.map((name) => (
                    <p key={name}>{name}</p>
                  ))}
                </div>
                <div className="space-y-1 font-mr-serif text-base sm:text-lg font-medium text-[#0F4094]">
                  {t.family.grandparentsRight.map((name) => (
                    <p key={name}>{name}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Little Inviter */}
            <div className="mx-auto max-w-xl rounded-full border border-[#7EC0FF]/70 bg-white px-6 py-3 shadow-sm">
              <p className="font-mr-serif text-base sm:text-lg font-semibold text-[#1554B8]">
                {t.family.littleInviterLabel}{' '}
                <span className="text-[#0F4094] font-bold">{t.family.littleInviterName}</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Part C: Contact Section */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="mt-14 rounded-3xl border-2 border-[#E5C358] bg-royal-ribbon p-6 sm:p-8 text-center text-white ring-2 ring-[#7EC0FF]/60 shadow-[0_24px_55px_-14px_rgba(22,85,188,0.35)]"
        >
          <p className="font-mr-serif text-xl sm:text-2xl font-bold text-white">
            {t.family.contactsTitle}
          </p>
          <p className="mt-1 font-mr-sans text-xs sm:text-sm text-[#EBF5FF]">
            {t.family.contactsSubtitle}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
            {INVITATION_DATA.contacts.map((contact) => (
              <div
                key={contact.display}
                className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/35 bg-white/15 p-4 backdrop-blur-sm"
              >
                <span className="font-en-display text-lg sm:text-xl font-semibold tracking-wider text-white">
                  {contact.display}
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={contact.tel}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#1554B8] shadow transition hover:bg-[#EBF5FF]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {t.family.callBtn}
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                      t.family.whatsappReplyText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1C9D52] px-4 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-[#158343]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t.family.whatsappBtn}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
