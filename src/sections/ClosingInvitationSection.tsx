import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, MessageCircle, Share2 } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider, DelicateFloralSprig } from '../components/BotanicalOrnament';

export const ClosingInvitationSection: React.FC = () => {
  const [confirmed, setConfirmed] = useState(false);
  const { t, language } = useLanguage();

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${t.hero.greeting}\n*${t.hero.firstBirthday} & ${t.hero.namingCeremony}*\n\n${t.hero.welcomeMessage}\n\n${t.details.dateValue}\n${t.details.timeValue}\n${t.details.venueName}, ${t.details.venueAddress}\n\n${t.header.whatsappShareFooter} ${
      typeof window !== 'undefined' ? window.location.href : ''
    }`
  )}`;

  const whatsappRsvpUrl = `https://wa.me/${INVITATION_DATA.contacts[0].whatsapp}?text=${encodeURIComponent(
    t.closing.whatsappRsvpMessage
  )}`;

  return (
    <footer
      id="closing"
      className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FBEAF0] via-[#F6DCE5] to-[#FFFDF8] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 text-center"
    >
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Closing Baby Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xs sm:max-w-sm"
        >
          <DelicateFloralSprig className="pointer-events-none absolute -top-5 -left-6 w-24 opacity-85" />
          <DelicateFloralSprig flip className="pointer-events-none absolute -bottom-5 -right-6 w-24 opacity-85" />

          <div className="overflow-hidden rounded-t-[180px] rounded-b-3xl border border-[#D6B477]/45 bg-[#FFFDF8] p-2.5 editorial-photo-shadow">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[170px] rounded-b-2xl">
              <img
                src={INVITATION_DATA.assets.closingPortrait}
                alt={t.closing.portraitAlt}
                loading="lazy"
                className="h-full w-full object-cover object-[56%_28%]"
              />
            </div>
          </div>
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="mt-10 max-w-2xl"
        >
          <ChampagneDivider className="mb-6" />

          <h2
            className={`text-[30px] sm:text-4xl lg:text-[46px] font-semibold leading-[1.2] text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.closing.thankYou}
          </h2>

          <p
            className={`mt-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#49343D]/90 ${
              language === 'mr' ? 'font-mr' : 'font-body'
            }`}
          >
            {t.closing.invitationText}
          </p>
        </motion.div>

        {/* Actions: Join Celebration & WhatsApp Share */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => setConfirmed(true)}
            aria-label={confirmed ? t.closing.rsvpConfirmedBtn : t.closing.rsvpBtn}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#49343D] px-7 py-3.5 text-sm sm:text-base font-medium text-[#FFFDF8] shadow-[0_14px_30px_-10px_rgba(73,52,61,0.4)] transition hover:bg-[#5E444F]"
          >
            {confirmed ? (
              <>
                <Check className="h-4 w-4 text-[#D6B477]" />
                <span>{t.closing.rsvpConfirmedBtn}</span>
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 text-[#D6B477]" />
                <span>{t.closing.rsvpBtn}</span>
              </>
            )}
          </button>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D6B477]/65 bg-[#FFFDF8] px-6 py-3.5 text-sm sm:text-base font-medium text-[#49343D] transition hover:bg-[#FBEAF0]"
          >
            <Share2 className="h-4 w-4 text-[#806D75]" />
            <span>{t.closing.shareBtn}</span>
          </a>
        </motion.div>

        {confirmed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 max-w-md rounded-2xl border border-[#D6B477]/50 bg-[#FFFDF8]/95 p-5 shadow-md"
          >
            <p className="text-xs sm:text-sm text-[#49343D]">{t.closing.confirmedNote}</p>
            <a
              href={whatsappRsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#49343D] px-5 py-2 text-xs font-medium text-[#FFFDF8] transition hover:bg-[#5E444F]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D6B477]" />
              {t.closing.whatsappRsvpBtn}
            </a>
          </motion.div>
        )}

        {/* Family Names & Final Namo Buddhay */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-14 w-full max-w-lg border-t border-[#D6B477]/45 pt-8 space-y-2"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#806D75]">
            {t.closing.familySignatureLabel}
          </p>
          <p
            className={`text-base sm:text-lg font-medium text-[#49343D] ${
              language === 'mr' ? 'font-mr' : 'font-editorial'
            }`}
          >
            {t.closing.familySignature}
          </p>
          <p
            className={`pt-4 text-xl sm:text-2xl font-semibold tracking-[0.12em] text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial uppercase'
            }`}
          >
            {t.closing.greeting}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
