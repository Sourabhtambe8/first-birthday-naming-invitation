import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, FileImage, MailOpen, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  GoldCornerFiligree,
  GoldenLotusDivider,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';

interface GrandInvitationSceneProps {
  onOpenOriginal: () => void;
}

export const GrandInvitationScene: React.FC<GrandInvitationSceneProps> = ({
  onOpenOriginal,
}) => {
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
          {t.invitation.hintOpen}
        </p>
        <GoldenLotusDivider className="mt-4" />

        {/* Direct Invitation Card (No Envelope / Pocket Animation) */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-2xl"
        >
          <TiltCard maxTilt={3} className="rounded-[30px]">
          <div className="royal-double-frame relative mx-auto overflow-hidden rounded-[30px] bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFF] to-[#EEF5FF] p-6 sm:p-11 shadow-[0_32px_80px_-14px_rgba(8,35,86,0.3)]">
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

              {/* Direct View Original Invitation Action */}
              <div className="mt-7 flex items-center justify-center">
                <MagneticButton
                  onClick={onOpenOriginal}
                  ariaLabel={t.invitation.viewOriginalBtn}
                  className="cta-gold-sheen relative overflow-hidden rounded-full border-2 border-[#E5C358] bg-royal-ribbon px-7 py-3 text-sm sm:text-base font-semibold text-white ring-2 ring-[#7EC0FF]/55 shadow-[0_14px_32px_-8px_rgba(15,64,148,0.45)] hover:shadow-[0_18px_38px_-8px_rgba(212,175,55,0.48)]"
                >
                  <FileImage className="h-4 w-4 text-[#F5E3A3]" />
                  <span className="font-mr-serif tracking-wide">{t.invitation.viewOriginalBtn}</span>
                </MagneticButton>
              </div>
            </div>
          </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
