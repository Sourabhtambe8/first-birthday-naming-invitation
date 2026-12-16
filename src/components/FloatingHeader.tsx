import React from 'react';
import { Music, Share2, VolumeX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FloatingHeaderProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onNavigate: (id: string) => void;
}

const NAV_KEYS = ['hero', 'princess', 'celebrations', 'details', 'memories', 'closing'] as const;

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({
  isPlaying,
  onToggleMusic,
  onNavigate,
}) => {
  const { t, language } = useLanguage();

  const handleShare = async () => {
    const shareText = `${t.hero.greeting}\n${t.hero.firstBirthday} & ${t.hero.namingCeremony}\n\n${t.hero.welcomeMessage}\n\n${t.details.dateValue}\n${t.details.timeValue}\n${t.details.venueName}, ${t.details.venueAddress}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.meta.pageTitle,
          text: shareText,
          url,
        });
        return;
      } catch {
        // User cancelled or fallback to WhatsApp
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${t.header.whatsappShareFooter} ${url}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4 pointer-events-none">
      <button
        type="button"
        onClick={() => onNavigate('hero')}
        className="pointer-events-auto flex shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-full border border-[#D6B477]/50 bg-[#FFFDF8]/92 px-3 py-1.5 text-[#49343D] shadow-[0_6px_18px_rgba(73,52,61,0.08)] backdrop-blur-md transition hover:bg-[#FBEAF0]"
      >
        <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B477]" />
        <span
          className={`text-[11px] sm:text-xs font-semibold tracking-wide whitespace-nowrap ${
            language === 'mr' ? 'font-mr' : 'font-editorial'
          }`}
        >
          {t.header.greeting}
        </span>
      </button>

      <nav
        aria-label={t.header.navAriaLabel}
        className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full border border-[#D6B477]/45 bg-[#FFFDF8]/92 px-2 py-1.5 shadow-[0_8px_24px_rgba(73,52,61,0.08)] backdrop-blur-md"
      >
        {NAV_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onNavigate(key)}
            className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium text-[#49343D] transition hover:bg-[#F6DCE5]/70 whitespace-nowrap"
          >
            {t.header.navItems[key]}
          </button>
        ))}
      </nav>

      <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <LanguageSwitcher />

        <button
          type="button"
          onClick={handleShare}
          aria-label={t.header.shareAriaLabel}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6B477]/50 bg-[#FFFDF8]/92 p-2 sm:px-3.5 sm:py-1.5 text-xs font-medium text-[#49343D] shadow-[0_6px_18px_rgba(73,52,61,0.08)] backdrop-blur-md transition hover:bg-[#FBEAF0]"
        >
          <Share2 className="h-3.5 w-3.5 shrink-0 text-[#806D75]" />
          <span className="hidden md:inline whitespace-nowrap">{t.header.shareLabel}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isPlaying ? t.header.musicPauseAria : t.header.musicPlayAria}
          aria-pressed={isPlaying}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full border p-2 sm:px-3.5 sm:py-1.5 text-xs font-medium shadow-[0_6px_18px_rgba(73,52,61,0.08)] backdrop-blur-md transition ${
            isPlaying
              ? 'border-[#D6B477] bg-[#F6DCE5] text-[#49343D]'
              : 'border-[#D6B477]/50 bg-[#FFFDF8]/92 text-[#49343D] hover:bg-[#FBEAF0]'
          }`}
        >
          {isPlaying ? (
            <>
              <Music className="h-3.5 w-3.5 shrink-0 text-[#49343D]" />
              <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                <span className="w-0.5 bg-[#49343D] animate-pulse h-2" />
                <span className="w-0.5 bg-[#49343D] animate-pulse h-3 [animation-delay:150ms]" />
                <span className="w-0.5 bg-[#49343D] animate-pulse h-1.5 [animation-delay:300ms]" />
              </span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#806D75]" />
              <span className="hidden md:inline whitespace-nowrap">{t.header.musicLabel}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
