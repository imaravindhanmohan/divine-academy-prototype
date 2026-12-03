import { X } from 'lucide-react';

interface SelectedGalleryImage {
  url: string;
  category: string;
  caption: string;
}

interface GalleryLightboxProps {
  selected: SelectedGalleryImage | null;
  onClose: () => void;
}

export function GalleryLightbox({
  selected,
  onClose,
}: GalleryLightboxProps) {
  if (!selected) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-gray-400 hover:text-gold transition-colors p-2"
        onClick={onClose}
        aria-label="Close image"
      >
        <X size={28} />
      </button>

      <img
        src={selected.url}
        alt={selected.caption}
        className="max-w-full max-h-[85vh] rounded-xl border border-gold/20"
        onClick={(e) => e.stopPropagation()}
      />

      <div className="absolute bottom-8 left-0 right-0 text-center">
        <span className="text-xs text-gold uppercase tracking-wider">
          {selected.category}
        </span>

        <p className="text-lg text-white mt-1">
          {selected.caption}
        </p>
      </div>
    </div>
  );
}