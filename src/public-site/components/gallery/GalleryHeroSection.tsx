import { IMAGES } from '@/data/images';

export function GalleryHeroSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.karateBlack}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black-primary/80 to-black-primary" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Gallery
        </div>

        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
          Academy Gallery
        </h1>

        <p className="text-lg text-gray-400">
          Capturing moments of training, achievement, and community.
        </p>
      </div>
    </section>
  );
}