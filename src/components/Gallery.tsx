import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '@/data/academy';
import { SectionHeading } from '@/components/ui/Primitives';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((img) => img.category === activeCategory),
    [activeCategory]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const next = useCallback(
    () => setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length)),
    [filtered.length]
  );

  const prev = useCallback(
    () =>
      setLightboxIndex((p) => (p === null ? null : (p - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-ink-800/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800/30 to-ink-900" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              Moments of <span className="gold-text-gradient">Excellence</span>
            </>
          }
          subtitle="A glimpse into our training sessions, events, belt promotions, and competitions."
        />

        {/* Category filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'gold-gradient text-ink-900 shadow-gold'
                  : 'glass-card text-gray-400 hover:text-gold-400 hover:border-gold-400/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 mt-10 [column-fill:_balance]"
        >
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`mb-4 break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer ${
                  img.span === 'tall'
                    ? 'row-span-2'
                    : img.span === 'wide'
                    ? 'sm:col-span-2'
                    : ''
                }`}
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    img.span === 'tall' ? 'h-[400px]' : 'h-[260px]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <span className="text-xs text-gold-400 uppercase tracking-wider">
                    {img.category}
                  </span>
                  <p className="text-white text-sm font-medium mt-1">{img.alt}</p>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <ZoomIn className="w-4 h-4 text-gold-400" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/95 backdrop-blur-xl p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 sm:left-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 sm:right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <span className="text-xs text-gold-400 uppercase tracking-wider">
                {filtered[lightboxIndex].category}
              </span>
              <p className="text-white text-sm mt-1">{filtered[lightboxIndex].alt}</p>
              <span className="text-gray-500 text-xs mt-1 block">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
