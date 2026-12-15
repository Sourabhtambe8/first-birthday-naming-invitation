import React from 'react';
import { Music, Share2, VolumeX } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

interface FloatingHeaderProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'प्रारंभ' },
  { id: 'story', label: 'प्रवास' },
  { id: 'invitation', label: 'निमंत्रण' },
  { id: 'details', label: 'स्थळ व वेळ' },
  { id: 'family', label: 'परिवार' },
];

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({
  isPlaying,
  onToggleMusic,
  onNavigate,
}) => {
  const handleShare = async () => {
    const shareText = `${INVITATION_DATA.spiritualGreeting}\n${INVITATION_DATA.eventTitle}\n\n${INVITATION_DATA.invitationVerse}\n\n${INVITATION_DATA.dateMr}\n${INVITATION_DATA.timeMr}\n${INVITATION_DATA.venueFullMr}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: INVITATION_DATA.eventTitle,
          text: shareText,
          url,
        });
        return;
      } catch {
        // User cancelled or fallback to WhatsApp
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\nआमंत्रण पहा: ${url}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-3 py-3 sm:px-6 sm:py-4 pointer-events-none">
      <button
        type="button"
        onClick={() => onNavigate('hero')}
        className="pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full border border-[#7EC0FF]/70 bg-white/90 px-3.5 py-1.5 text-[#0F4094] shadow-[0_8px_24px_rgba(22,85,188,0.14)] backdrop-blur-md transition hover:bg-[#1554B8] hover:text-white"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-[#1E6AE0] shadow-[0_0_8px_#7EC0FF]" />
        <span className="font-mr-serif text-xs sm:text-sm font-bold tracking-wide">
          {INVITATION_DATA.spiritualGreeting}
        </span>
      </button>

      <nav
        aria-label="Scene navigation"
        className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-[#0F3D8A]/18 bg-white/90 px-2 py-1.5 shadow-[0_10px_28px_rgba(8,35,86,0.14)] backdrop-blur-md"
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold text-[#0B2E6B] transition hover:bg-[#0F3D8A] hover:text-white"
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share invitation on WhatsApp"
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0F3D8A]/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0F3D8A] shadow-md backdrop-blur-md transition hover:bg-[#0F3D8A] hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">शेअर करा</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
          className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition ${
            isPlaying
              ? 'border-white/70 bg-[#0F3D8A] text-white'
              : 'border-[#0F3D8A]/20 bg-white/90 text-[#0F3D8A] hover:bg-white'
          }`}
        >
          {isPlaying ? (
            <>
              <Music className="h-3.5 w-3.5 text-white" />
              <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                <span className="w-0.5 bg-white animate-pulse h-2" />
                <span className="w-0.5 bg-white animate-pulse h-3 [animation-delay:150ms]" />
                <span className="w-0.5 bg-white animate-pulse h-1.5 [animation-delay:300ms]" />
              </span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">संगीत</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
