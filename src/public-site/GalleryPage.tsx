import { useEffect, useState } from 'react';
import { galleryService } from '@/services';
import { GalleryItem } from '@/types';
import { IMAGES } from '@/data/images';

import { GalleryHeroSection } from './components/gallery/GalleryHeroSection';
import { GalleryGridSection } from './components/gallery/GalleryGridSection';
import { GalleryLightbox } from './components/gallery/GalleryLightbox';

const fallbackImages = [
  IMAGES.karate1,
  IMAGES.yoga2,
  IMAGES.karateKids,
  IMAGES.karate3,
  IMAGES.yoga3,
  IMAGES.karateDojo,
  IMAGES.karateBlack,
  IMAGES.yoga4,
  IMAGES.karate2,
  IMAGES.yoga1,
  IMAGES.karateGi,
  IMAGES.heroKarate,
];

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    setItems(galleryService.getAll());
  }, []);

  const allImages =
    items.length > 0
      ? items.map((item) => ({
          url: item.url,
          category: item.category,
          caption: item.caption,
        }))
      : fallbackImages.map((url, i) => ({
          url,
          category: ['Karate', 'Yoga', 'Events', 'Training'][i % 4],
          caption: 'Academy Photo',
        }));

  const categories = [
    'all',
    ...Array.from(new Set(allImages.map((image) => image.category))),
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <GalleryHeroSection />

      <GalleryGridSection
        images={allImages}
        categories={categories}
        category={category}
        onCategoryChange={setCategory}
        onImageSelect={(image) =>
          setSelected({
            id: String(allImages.indexOf(image)),
            url: image.url,
            category: image.category,
            caption: image.caption,
            uploadedAt: '',
          })
        }
      />

      <GalleryLightbox
        selected={
          selected
            ? {
                url: selected.url,
                category: selected.category,
                caption: selected.caption,
              }
            : null
        }
        onClose={() => setSelected(null)}
      />
    </div>
  );
}