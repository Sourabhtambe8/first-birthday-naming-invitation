import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, FileImage, MailOpen, MapPin, Sparkles, X } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  GoldCornerFiligree,
  GoldenLotusDivider,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';

const ROYAL_BURST_PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  angle: (i / 20) * Math.PI * 2,
  distance: 90 + (i % 4) * 38,
  size: 5 + (i % 3) * 3,
  isWhite: i % 2 === 0,
}));

export const GrandInvitationScene: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showOriginalModal, setShowOriginalModal] = useState(false);
  const { t } = useLanguage();

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#EFF5FF] to-[#E2EDFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
    >
      {/* Subtle Royal & White Mist Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,104,204,0.14)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#0F3D8A]/25 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#0F3D8A] shadow-sm">
          <MailOpen className="h-3.5 w-3.5 text-[#1752B5]" />
          {t.invitation.eyebrow}
        </span>

        <h2 className="mt-4 font-mr-serif text-2xl sm:text-4xl font-bold text-[#082356]">
          {t.invitation.heading}
        </h2>
        <p className="mt-2 font-mr-sans text-sm sm:text-base text-[#0B2E6B]/80">
          {isOpen ? t.invitation.hintOpen : t.invitation.hintClosed}
        </p>
        <GoldenLotusDivider className="mt-4" />

        {/* Interactive 3D Envelope Stage */}
        <div className="relative mx-auto mt-12 max-w-2xl">
          {/* Royal Blue & White Mist Burst when Envelope Opens */}
          <AnimatePresence>
            {isOpen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-24 left-1/2 z-30 -translate-x-1/2"
              >
                {ROYAL_BURST_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                    animate={{
                      x: Math.cos(p.angle) * p.distance,
                      y: Math.sin(p.angle) * p.distance - 40,
                      opacity: 0,
                      scale: 1.5,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.35, ease: 'easeOut' }}
                    style={{ width: p.size, height: p.size }}
                    className={`absolute rounded-full ${
                      p.isWhite
                        ? 'bg-white shadow-[0_0_14px_rgba(255,255,255,0.95)]'
                        : 'bg-[#2568CC] shadow-[0_0_14px_rgba(23,82,181,0.75)]'
                    }`}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Closed / Opening Envelope Shell */}
          <div className="perspective-1400 relative mx-auto">
            {!isOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -4 }}
                onClick={() => setIsOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsOpen(true);
                  }
                }}
                aria-label={t.invitation.envelopeAria}
                className="paper-envelope-texture group relative mx-auto h-72 sm:h-80 w-full max-w-lg cursor-pointer select-none overflow-hidden rounded-3xl border-2 border-[#E5C358] bg-gradient-to-br from-[#5BA8FF] via-[#2878E8] to-[#1554B8] p-6 ring-2 ring-white/75 shadow-[0_28px_60px_-15px_rgba(22,85,188,0.38)] transition"
              >
                {/* Envelope Inner Border */}
                <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#F5E3A3]/55" />

                {/* Top Triangular Flap */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-40 rounded-t-3xl bg-gradient-to-b from-[#7EC0FF] to-[#2878E8] shadow-md"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 95%)',
                    borderBottom: '2px solid rgba(229, 195, 88, 0.85)',
                  }}
                />

                {/* Golden Pearl & Royal Blue Seal Button */}
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  className="relative z-20 mx-auto mt-16 sm:mt-20 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-2 border-[#0F3D8A] bg-pearl-metallic text-[#082356] ring-4 ring-white/55 shadow-[0_12px_30px_rgba(4,18,48,0.38)] transition group-hover:scale-110"
                >
                  <Sparkles className="h-6 w-6 text-[#0F3D8A]" />
                  <span className="mt-0.5 font-mr-serif text-[11px] font-bold">
                    {t.invitation.sealText}
                  </span>
                </motion.div>

                <div className="relative z-10 mt-6 sm:mt-8 text-center">
                  <p className="font-mr-serif text-lg sm:text-xl font-bold text-white">
                    {t.invitation.envelopeGreeting}
                  </p>
                  <p className="mt-1 font-mr-sans text-xs sm:text-sm text-[#DCEBFF]">
                    {t.invitation.cardTitle} — {t.invitation.envelopePrompt}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.94, rotateX: -14 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="royal-double-frame relative mx-auto overflow-hidden rounded-[30px] bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFF] to-[#EEF5FF] p-6 sm:p-11 shadow-[0_32px_80px_-14px_rgba(8,35,86,0.3)]"
              >
                <GoldCornerFiligree className="pointer-events-none absolute top-2 left-2 h-16 w-16 sm:h-20 sm:w-20" />
                <GoldCornerFiligree className="pointer-events-none absolute top-2 right-2 h-16 w-16 sm:h-20 sm:w-20 scale-x-[-1]" />
                <GoldCornerFiligree className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 sm:h-20 sm:w-20 scale-y-[-1]" />
                <GoldCornerFiligree className="pointer-events-none absolute bottom-2 right-2 h-16 w-16 sm:h-20 sm:w-20 -scale-x-100 -scale-y-100" />

                <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-5 -left-5 w-24 sm:w-32 opacity-80" />
                <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-5 -right-5 w-24 sm:w-32 opacity-80" />

                <div className="relative z-10 mx-auto max-w-xl">
                  {/* Spiritual Header */}
                  <p className="font-mr-serif text-xl sm:text-2xl font-bold text-[#0F3D8A]">
                    {t.invitation.cardGreeting}
                  </p>
                  <GoldenLotusDivider className="mt-2" />

                  {/* Royal Blue & Gold Ribbon Header */}
                  <div className="mt-5 inline-block rounded-2xl border-2 border-[#E5C358] bg-royal-ribbon px-6 py-3.5 sm:px-9 sm:py-4 ring-2 ring-[#0F3D8A]/25 shadow-lg">
                    <h3 className="font-mr-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                      {t.invitation.cardTitle}
                    </h3>
                  </div>

                  {/* Invitation Verse */}
                  <p className="mt-6 font-mr-serif text-base sm:text-xl font-medium leading-relaxed text-[#082356]">
                    {t.invitation.verse}
                  </p>

                  {/* Royal Blue, White & Gold Event Details Box */}
                  <div className="mt-7 rounded-2xl border-2 border-[#D4AF37]/55 bg-white p-5 sm:p-7 text-left shadow-[0_14px_34px_-12px_rgba(8,35,86,0.16)] space-y-4">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0F3D8A] border border-[#0F3D8A]/20">
                        <Calendar className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-mr-serif text-base sm:text-lg font-bold text-[#082356]">
                          {t.invitation.dateText}
                        </p>
                        <p className="font-en-editorial italic text-xs text-[#2568CC]">
                          {t.invitation.dateSubtext}
                        </p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-gradient-to-r from-transparent via-[#0F3D8A]/25 to-transparent" />

                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0F3D8A] border border-[#0F3D8A]/20">
                        <Clock className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-mr-serif text-base sm:text-lg font-bold text-[#082356]">
                          {t.invitation.timeText}
                        </p>
                        <p className="font-en-editorial italic text-xs text-[#2568CC]">
                          {t.invitation.timeSubtext}
                        </p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-gradient-to-r from-transparent via-[#0F3D8A]/25 to-transparent" />

                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#0F3D8A] border border-[#0F3D8A]/20">
                        <MapPin className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-mr-serif text-base sm:text-lg font-bold text-[#082356]">
                          {t.invitation.venueLabel} {t.invitation.venueLines[0]}
                          <br />
                          {t.invitation.venueLines[1]}
                        </p>
                        <p className="font-en-editorial italic text-xs text-[#2568CC]">
                          {t.invitation.venueSubtext}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions inside Revealed Card */}
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowOriginalModal(true)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0F3D8A]/30 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F3D8A] shadow-sm transition hover:bg-[#0F3D8A] hover:text-white"
                    >
                      <FileImage className="h-4 w-4" />
                      {t.invitation.viewOriginalBtn}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0F3D8A]/20 bg-[#EEF5FF] px-4 py-2 text-xs sm:text-sm font-semibold text-[#082356] transition hover:bg-[#DCEBFF]"
                    >
                      {t.invitation.closeEnvelopeBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Original Card Image Modal */}
      <AnimatePresence>
        {showOriginalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOriginalModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#041230]/88 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl border-2 border-white bg-white p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowOriginalModal(false)}
                aria-label={t.invitation.originalModalCloseAria}
                className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-[#0F3D8A] p-2 text-white shadow-lg transition hover:bg-[#082356]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={INVITATION_DATA.assets.originalCard}
                alt={t.invitation.originalModalAlt}
                className="max-h-[84vh] w-full rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
