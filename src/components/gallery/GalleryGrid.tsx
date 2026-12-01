import { galleryItems } from "../../data/gallery"

function GalleryGrid() {
  const activeGalleryItems = galleryItems.filter(
    (item) => item.isActive
  )

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeGalleryItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-black)]">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-6xl font-bold text-[var(--color-gold)]/10">
                      {item.id
                        .replace("gallery-", "")
                        .padStart(2, "0")}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
                    {item.id
                      .replace("gallery-", "")
                      .padStart(2, "0")}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-white">
                    {item.title}
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
                    {item.category}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] p-5">
                <p className="text-sm font-semibold text-white">
                  {item.title}
                </p>

                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[var(--color-gold)]">
                  {item.category}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GalleryGrid