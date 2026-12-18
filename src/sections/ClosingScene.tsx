import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, MessageCircle, Share2, Sparkles } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  GoldenLotusDivider,
  SoftCloudLayer,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';

export const ClosingScene: React.FC = () => {
  const [confirmed, setConfirmed] = useState(false);
  const { t } = useLanguage();

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${t.invitation.cardGreeting}\n*${t.invitation.cardTitle}*\n\n${t.invitation.verse}\n\n📅 ${t.invitation.dateText}\n⏰ ${t.invitation.timeText}\n📍 ${t.invitation.venueLabel} ${t.invitation.venueLines.join(' ')}\n\n${t.header.whatsappShareFooter} ${
      typeof window !== 'undefined' ? window.location.href : ''
    }`
  )}`;

  const whatsappRsvpUrl = `https://wa.me/${INVITATION_DATA.contacts[0].whatsapp}?text=${encodeURIComponent(
    t.closing.whatsappRsvpMessage
  )}`;

  return (
    <footer
      id="closing"
      className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#D6EAFF] via-[#F2F8FF] to-[#FFFFFF] px-4 py-20 sm:px-6 lg:px-10 text-center"
    >
      <SoftCloudLayer className="pointer-events-none absolute top-0 left-0 w-full opacity-85 animate-cloud-slow rotate-180" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Baby Sunset Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, clipPath: 'circle(15% at 50% 45%)' }}
          whileInView={{ opacity: 1, scale: 1, clipPath: 'circle(80% at 50% 50%)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-xs sm:max-w-sm"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,rgba(245,227,163,0.34)_38%,rgba(220,235,255,0.72)_60%,transparent_76%)] blur-lg animate-pulse-glow"
          />
          <TiltCard maxTilt={5} className="rounded-t-[170px] rounded-b-[32px]">
            <div className="royal-double-frame relative overflow-hidden rounded-t-[170px] rounded-b-[32px] bg-white p-2 shadow-[0_28px_65px_-16px_rgba(8,35,86,0.28)]">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[162px] rounded-b-[24px]">
                <img
                  src={INVITATION_DATA.assets.babyBeachSunset}
                  alt={t.closing.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[56%_28%]"
                />
              </div>
            </div>
          </TiltCard>
          <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-6 -left-7 w-24 sm:w-28" />
          <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-6 -right-7 w-24 sm:w-28" />
        </motion.div>

        {/* Emotional Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-10"
        >
          <GoldenLotusDivider className="mb-5" />

          <h2 className="font-mr-serif text-2xl sm:text-4xl font-bold leading-snug text-[#082356]">
            {t.closing.line1}
          </h2>
          <p className="mt-3 font-mr-serif text-xl sm:text-2xl font-semibold text-[#1752B5]">
            {t.closing.line2}
          </p>

          <p className="mt-3 font-en-editorial italic text-lg text-[#0F3D8A]">
            {t.closing.poeticLine}
          </p>

          {/* Interactive RSVP CTA + WhatsApp Sharing */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton
              onClick={() => setConfirmed(true)}
              ariaLabel={confirmed ? t.closing.ctaConfirmed : t.closing.ctaDefault}
              className="cta-gold-sheen relative overflow-hidden rounded-full border-2 border-[#E5C358] bg-royal-ribbon px-8 py-3.5 text-base sm:text-lg font-semibold text-white ring-2 ring-[#7EC0FF]/50 shadow-[0_18px_40px_-8px_rgba(8,35,86,0.48)] hover:shadow-[0_22px_45px_-8px_rgba(212,175,55,0.48)]"
            >
              {confirmed ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-[#DCEBFF]" />
                  <span className="font-mr-serif">{t.closing.ctaConfirmed}</span>
                </>
              ) : (
                <>
                  <Heart className="h-5 w-5 text-[#DCEBFF]" />
                  <span className="font-mr-serif">{t.closing.ctaDefault}</span>
                </>
              )}
            </MagneticButton>

            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F3D8A]/25 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F3D8A] shadow-md transition hover:bg-[#0F3D8A] hover:text-white"
            >
              <Share2 className="h-4 w-4" />
              <span className="font-mr-sans">{t.closing.shareBtn}</span>
            </a>
          </div>

          {confirmed && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-6 max-w-md rounded-2xl border border-[#0F3D8A]/25 bg-white/95 p-5 shadow-lg"
            >
              <p className="flex items-center justify-center gap-1.5 font-mr-serif text-base font-bold text-[#0F3D8A]">
                <Sparkles className="h-4 w-4 text-[#2568CC]" />
                {t.closing.confirmedTitle}
              </p>
              <p className="mt-1 font-mr-sans text-xs sm:text-sm text-[#082356]/80">
                {t.closing.confirmedSubtitle}
              </p>
              <a
                href={whatsappRsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1C9D52] px-5 py-2 text-xs font-semibold text-white shadow transition hover:bg-[#158343]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t.closing.confirmedWhatsappBtn}
              </a>
            </motion.div>
          )}

          {/* Footer Spiritual Emblem */}
          <div className="mt-12 pt-6 border-t border-[#0F3D8A]/20">
            <p className="font-mr-serif text-sm font-semibold text-[#0F3D8A]">
              {t.closing.footerTop}
            </p>
            <p className="mt-1 font-mr-sans text-xs text-[#082356]/70">
              {t.closing.footerBottom}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
