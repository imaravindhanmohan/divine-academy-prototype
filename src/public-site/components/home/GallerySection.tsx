import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data/images';

export function GallerySection() {
  const galleryImages = [
    IMAGES.karate1,
    IMAGES.yoga2,
    IMAGES.karateKids,
    IMAGES.karate3,
    IMAGES.yoga3,
    IMAGES.karateDojo,
    IMAGES.karateBlack,
    IMAGES.yoga4,
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Gallery
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold text-white">
          Moments from Our Dojo
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className={`rounded-xl overflow-hidden border border-gold/10 hover:border-gold/40 transition-all group cursor-pointer ${
              i % 3 === 0 ? 'md:row-span-2' : ''
            }`}
          >
            <img
              src={img}
              alt="Gallery"
              className={`w-full ${
                i % 3 === 0 ? 'h-full min-h-[200px]' : 'h-40'
              } object-cover transition-transform duration-500 group-hover:scale-110`}
            />
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-gold hover:text-gold-light"
        >
          View Full Gallery <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
