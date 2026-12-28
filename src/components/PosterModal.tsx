import { useEffect } from 'react';
import { X } from 'lucide-react';

interface PosterModalProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function PosterModal({ src, alt, caption, onClose }: PosterModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center rounded-2xl bg-white p-3 sm:p-4 shadow-2xl overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/90 text-white hover:bg-navy-800 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="max-h-[80vh] w-auto object-contain rounded-xl"
        />
        {caption && (
          <p className="mt-3 text-sm font-medium text-slate-700 text-center px-4">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
