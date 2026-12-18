import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';

interface InvitationLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DOWNLOAD_FILENAME = 'Shivanya_First_Birthday_Naming_Ceremony_Invitation.png';

export const InvitationLightboxModal: React.FC<InvitationLightboxModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { t } = useLanguage();
  const [isDownloading, setIsDownloading] = useState(false);
  const savedScrollYRef = useRef<number>(0);

  // Lock background scroll while open & restore exact scroll position on close
  useEffect(() => {
    if (!isOpen) return;

    savedScrollYRef.current = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;

      const targetY = savedScrollYRef.current;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    };
  }, [isOpen, onClose]);

  const triggerBlobDownload = (blob: Blob) => {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = DOWNLOAD_FILENAME;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  };

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const response = await fetch(INVITATION_DATA.assets.originalCard);
      const sourceBlob = await response.blob();

      // If already PNG, download directly; otherwise encode lossless PNG at exact original resolution
      if (sourceBlob.type === 'image/png') {
        triggerBlobDownload(sourceBlob);
        return;
      }

      const objectUrl = URL.createObjectURL(sourceBlob);
      try {
        const img = new Image();
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Failed to load invitation image'));
          img.src = objectUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          triggerBlobDownload(sourceBlob);
          return;
        }
        ctx.drawImage(img, 0, 0);

        const pngBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
        triggerBlobDownload(pngBlob ?? sourceBlob);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    } catch {
      // Fallback: direct fetch download link
      const link = document.createElement('a');
      link.href = INVITATION_DATA.assets.originalCard;
      link.download = DOWNLOAD_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.invitation.originalModalAlt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A40]/88 bg-gradient-to-b from-[#0A2966]/92 via-[#071D49]/94 to-[#041230]/96 p-4 sm:p-8 backdrop-blur-md"
        >
          {/* Top-Left Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={t.invitation.originalModalCloseAria}
            title={t.invitation.originalModalCloseAria}
            className="fixed top-4 left-4 sm:top-6 sm:left-6 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/75 bg-white/90 text-[#0F3D8A] shadow-[0_8px_24px_rgba(4,18,48,0.45)] backdrop-blur-md transition duration-200 hover:border-[#D4AF37] hover:bg-[#FFF9E6] hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Top-Right Floating Download Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void handleDownload();
            }}
            disabled={isDownloading}
            aria-label="Download Invitation"
            title="Download Invitation"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/75 bg-white/90 text-[#0F3D8A] shadow-[0_8px_24px_rgba(4,18,48,0.45)] backdrop-blur-md transition duration-200 hover:border-[#D4AF37] hover:bg-[#FFF9E6] hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] active:scale-95 disabled:opacity-60"
          >
            <Download className={`h-4.5 w-4.5 ${isDownloading ? 'animate-pulse' : ''}`} />
          </button>

          {/* Centered Original Invitation Card Container (pinch-to-zoom friendly, zero crop/distortion) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ touchAction: 'pinch-zoom pan-x pan-y' }}
            className="relative flex max-h-[88dvh] max-w-[92vw] items-center justify-center"
          >
            <img
              src={INVITATION_DATA.assets.originalCard}
              alt={t.invitation.originalModalAlt}
              className="max-h-[88dvh] max-w-[92vw] h-auto w-auto rounded-2xl border border-white/40 object-contain shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
