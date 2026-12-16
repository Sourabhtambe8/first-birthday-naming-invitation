import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  Clock,
  FileImage,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  X,
} from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider } from '../components/BotanicalOrnament';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(INVITATION_DATA.eventIsoStart).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    reached: false,
  };
}

export const EventDetailsSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);
  const [showOriginalModal, setShowOriginalModal] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const downloadIcsFile = () => {
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Birthday & Naming Ceremony Invitation//MR-EN',
      'BEGIN:VEVENT',
      'UID:first-birthday-naming-20261222@jadhavfamily',
      'DTSTAMP:20261216T063000Z',
      'DTSTART;TZID=Asia/Kolkata:20261222T180000',
      'DTEND;TZID=Asia/Kolkata:20261222T220000',
      `SUMMARY:${t.details.icsSummary}`,
      `DESCRIPTION:${t.details.icsDescription}`,
      `LOCATION:${t.details.icsLocation}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Birthday-Naming-Ceremony-Invitation.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    t.details.icsSummary
  )}&dates=20261222T123000Z/20261222T163000Z&details=${encodeURIComponent(
    t.details.icsDescription
  )}&location=${encodeURIComponent(t.details.icsLocation)}`;

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-[#FFFDF8] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#806D75]">
            {t.details.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[30px] sm:text-4xl lg:text-[48px] font-semibold leading-[1.18] text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.details.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#806D75] ${
              language === 'mr' ? 'font-mr' : 'font-body'
            }`}
          >
            {t.details.subtext}
          </p>
          <ChampagneDivider className="mt-4" />
        </motion.div>

        {/* Upcoming Countdown (rendered only if event date is still upcoming) */}
        {!timeLeft.reached && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mx-auto mt-10 max-w-xl rounded-2xl border border-[#D6B477]/45 bg-[#FBEAF0]/55 px-5 py-5 text-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
              {t.details.countdownTitle}
            </p>
            <div className="mt-3.5 grid grid-cols-4 gap-3">
              {[
                { key: 'days', label: t.details.countdownUnits.days, value: timeLeft.days },
                { key: 'hours', label: t.details.countdownUnits.hours, value: timeLeft.hours },
                { key: 'minutes', label: t.details.countdownUnits.minutes, value: timeLeft.minutes },
                { key: 'seconds', label: t.details.countdownUnits.seconds, value: timeLeft.seconds },
              ].map((unit) => (
                <div key={unit.key} className="rounded-xl bg-[#FFFFFF] py-2.5 border border-[#D6B477]/30">
                  <div className="font-editorial text-2xl sm:text-3xl font-semibold text-[#49343D]">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[11px] sm:text-xs text-[#806D75]">{unit.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Invitation Event Information Block (Date, Time, Venue) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="mt-12 rounded-3xl border border-[#D6B477]/45 bg-[#FFFFFF] p-7 sm:p-11 editorial-photo-shadow"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:divide-x md:divide-[#D6B477]/35">
            {/* Date */}
            <div className="flex flex-col items-center text-center md:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B477]/50 bg-[#FBEAF0] text-[#49343D]">
                <Calendar className="h-5 w-5" />
              </div>
              <span className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                {t.details.dateLabel}
              </span>
              <p
                className={`mt-2 text-lg sm:text-xl font-semibold text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.details.dateValue}
              </p>
            </div>

            {/* Time */}
            <div className="flex flex-col items-center text-center md:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B477]/50 bg-[#FBEAF0] text-[#49343D]">
                <Clock className="h-5 w-5" />
              </div>
              <span className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                {t.details.timeLabel}
              </span>
              <p
                className={`mt-2 text-lg sm:text-xl font-semibold text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.details.timeValue}
              </p>
            </div>

            {/* Venue */}
            <div className="flex flex-col items-center text-center md:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B477]/50 bg-[#FBEAF0] text-[#49343D]">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                {t.details.venueLabel}
              </span>
              <p
                className={`mt-2 text-lg sm:text-xl font-semibold text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.details.venueName}
              </p>
              <p
                className={`mt-1 text-sm text-[#806D75] ${
                  language === 'mr' ? 'font-mr' : 'font-body'
                }`}
              >
                {t.details.venueAddress}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 border-t border-[#D6B477]/25 pt-7">
            <a
              href={INVITATION_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#49343D] px-6 py-3 text-sm font-medium text-[#FFFDF8] transition hover:bg-[#5E444F]"
            >
              <Navigation className="h-4 w-4 text-[#D6B477]" />
              <span>{t.details.mapsBtn}</span>
            </a>

            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D6B477]/60 bg-[#FFFDF8] px-5 py-3 text-sm font-medium text-[#49343D] transition hover:bg-[#FBEAF0]"
            >
              <CalendarPlus className="h-4 w-4 text-[#806D75]" />
              <span>{t.details.googleCalBtn}</span>
            </a>

            <button
              type="button"
              onClick={downloadIcsFile}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D6B477]/60 bg-[#FFFDF8] px-5 py-3 text-sm font-medium text-[#49343D] transition hover:bg-[#FBEAF0]"
            >
              <CalendarPlus className="h-4 w-4 text-[#806D75]" />
              <span>{t.details.icsBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOriginalModal(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D6B477]/45 bg-[#FBEAF0]/70 px-5 py-3 text-sm font-medium text-[#49343D] transition hover:bg-[#F6DCE5]"
            >
              <FileImage className="h-4 w-4 text-[#806D75]" />
              <span>{t.details.viewOriginalBtn}</span>
            </button>
          </div>
        </motion.div>

        {/* Family Details & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.16 }}
          className="mt-14 text-center"
        >
          <h3
            className={`text-2xl sm:text-3xl font-semibold text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.details.familyHeading}
          </h3>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Parents & Little Inviter */}
            <div className="rounded-2xl border border-[#D6B477]/35 bg-[#FBEAF0]/45 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                  {t.details.parentsTitle}
                </p>
                <p className="mt-2 font-mr text-base sm:text-lg font-medium text-[#49343D]">
                  {t.details.parents[0]} &nbsp;•&nbsp; {t.details.parents[1]}
                </p>
              </div>

              <div className="h-[1px] bg-[#D6B477]/30" />

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                  {t.details.littleInviterLabel}
                </p>
                <p className="mt-1.5 font-mr text-base sm:text-lg font-semibold text-[#49343D]">
                  {t.details.littleInviterName}
                </p>
              </div>

              <div className="h-[1px] bg-[#D6B477]/30" />

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                  {t.details.bhanteLabel}
                </p>
                <p className="mt-1.5 font-editorial text-lg font-medium text-[#49343D]">
                  {t.details.bhanteName}
                </p>
              </div>
            </div>

            {/* Grandparents & Contacts */}
            <div className="rounded-2xl border border-[#D6B477]/35 bg-[#FBEAF0]/45 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                  {t.details.grandparentsTitle}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 font-mr text-sm sm:text-base text-[#49343D]">
                  <div className="space-y-1">
                    {t.details.grandparentsLeft.map((name) => (
                      <p key={name}>{name}</p>
                    ))}
                  </div>
                  <div className="space-y-1">
                    {t.details.grandparentsRight.map((name) => (
                      <p key={name}>{name}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-[#D6B477]/30 pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#806D75]">
                  {t.details.contactsLabel}
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {INVITATION_DATA.contacts.map((contact) => (
                    <div
                      key={contact.display}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFFDF8] px-4 py-2.5 border border-[#D6B477]/30"
                    >
                      <span className="font-body text-sm font-medium text-[#49343D]">
                        {contact.display}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={contact.tel}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F6DCE5] px-3 py-1 text-xs font-medium text-[#49343D] transition hover:bg-[#49343D] hover:text-[#FFFDF8]"
                        >
                          <Phone className="h-3 w-3" />
                          {t.details.callBtn}
                        </a>
                        <a
                          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                            t.details.whatsappGreeting
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#D6B477]/55 bg-[#FFFDF8] px-3 py-1 text-xs font-medium text-[#49343D] transition hover:bg-[#FBEAF0]"
                        >
                          <MessageCircle className="h-3 w-3" />
                          {t.details.whatsappBtn}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Original Card Modal */}
      <AnimatePresence>
        {showOriginalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOriginalModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#49343D]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl border border-[#D6B477]/60 bg-[#FFFDF8] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowOriginalModal(false)}
                aria-label={t.details.originalModalCloseAria}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-full bg-[#49343D] p-2 text-[#FFFDF8] shadow transition hover:bg-[#5E444F]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={INVITATION_DATA.assets.originalCard}
                alt={t.details.originalModalAlt}
                className="max-h-[84vh] w-full rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
