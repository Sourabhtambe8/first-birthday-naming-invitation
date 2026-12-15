import React from 'react';
import { Music, Share2, VolumeX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FloatingHeaderProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onNavigate: (id: string) => void;
}

const NAV_KEYS = ['hero', 'story', 'invitation', 'details', 'family'] as const;

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({
  isPlaying,
  onToggleMusic,
  onNavigate,
}) => {
  const { t } = useLanguage();

  const handleShare = async () => {
    const shareText = `${t.invitation.cardGreeting}\n${t.invitation.cardTitle}\n\n${t.invitation.verse}\n\n${t.invitation.dateText}\n${t.invitation.timeText}\n${t.invitation.venueLabel} ${t.invitation.venueLines.join(' ')}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.invitation.cardTitle,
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
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-2.5 py-3 sm:px-6 sm:py-4 pointer-events-none">
      <button
        type="button"
        onClick={() => onNavigate('hero')}
        className="pointer-events-auto flex shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-full border border-[#7EC0FF]/70 bg-white/90 px-2.5 py-1.5 sm:px-3.5 text-[#0F4094] shadow-[0_8px_24px_rgba(22,85,188,0.14)] backdrop-blur-md transition hover:bg-[#1554B8] hover:text-white"
      >
        <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1E6AE0] shadow-[0_0_8px_#7EC0FF]" />
        <span className="font-mr-serif text-[11px] sm:text-sm font-bold tracking-wide whitespace-nowrap">
          {t.header.greeting}
        </span>
      </button>

      <nav
        aria-label={t.header.navAriaLabel}
        className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full border border-[#0F3D8A]/18 bg-white/90 px-2 py-1.5 shadow-[0_10px_28px_rgba(8,35,86,0.14)] backdrop-blur-md"
      >
        {NAV_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onNavigate(key)}
            className="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold text-[#0B2E6B] transition hover:bg-[#0F3D8A] hover:text-white whitespace-nowrap"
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
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0F3D8A]/20 bg-white/90 p-2 sm:px-3.5 sm:py-1.5 text-xs font-semibold text-[#0F3D8A] shadow-md backdrop-blur-md transition hover:bg-[#0F3D8A] hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden md:inline whitespace-nowrap">{t.header.shareLabel}</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isPlaying ? t.header.musicPauseAria : t.header.musicPlayAria}
          aria-pressed={isPlaying}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full border p-2 sm:px-3.5 sm:py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition ${
            isPlaying
              ? 'border-white/70 bg-[#0F3D8A] text-white'
              : 'border-[#0F3D8A]/20 bg-white/90 text-[#0F3D8A] hover:bg-white'
          }`}
        >
          {isPlaying ? (
            <>
              <Music className="h-3.5 w-3.5 shrink-0 text-white" />
              <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                <span className="w-0.5 bg-white animate-pulse h-2" />
                <span className="w-0.5 bg-white animate-pulse h-3 [animation-delay:150ms]" />
                <span className="w-0.5 bg-white animate-pulse h-1.5 [animation-delay:300ms]" />
              </span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden md:inline whitespace-nowrap">{t.header.musicLabel}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
