import { ImageIcon } from 'lucide-react';

interface GalleryImage {
  url: string;
  category: string;
  caption: string;
}

interface GalleryGridSectionProps {
  images: GalleryImage[];
  categories: string[];
  category: string;
  onCategoryChange: (category: string) => void;
  onImageSelect: (image: GalleryImage, index: number) => void;
}

export function GalleryGridSection({
  images,
  categories,
  category,
  onCategoryChange,
  onImageSelect,
}: GalleryGridSectionProps) {
  const filtered =
    category === 'all'
      ? images
      : images.filter((image) => image.category === category);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all capitalize ${
              category === cat
                ? 'bg-gold/15 text-gold border border-gold/30'
                : 'text-gray-400 hover:text-gold hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <ImageIcon
            className="text-gray-600 mx-auto mb-4"
            size={48}
          />

          <p className="text-gray-500">
            No images in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((image, index) => (
            <div
              key={index}
              onClick={() => onImageSelect(image, index)}
              className={`rounded-xl overflow-hidden border border-gold/10 hover:border-gold/40 transition-all group cursor-pointer relative ${
                index % 5 === 0
                  ? 'md:col-span-2 md:row-span-2'
                  : ''
              }`}
            >
              <img
                src={image.url}
                alt={image.caption}
                className={`w-full ${
                  index % 5 === 0
                    ? 'h-full min-h-[250px]'
                    : 'h-44'
                } object-cover transition-transform duration-500 group-hover:scale-110`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div>
                  <span className="text-xs text-gold uppercase tracking-wider">
                    {image.category}
                  </span>

                  <p className="text-sm text-white">
                    {image.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}