function GalleryHero() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)] sm:text-sm">
              Academy Gallery
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Moments Of
            <span className="block text-[var(--color-gold)]">
              Strength & Discipline.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
            Explore moments from our training, academy activities and
            journey of developing strength, discipline and character.
          </p>
        </div>
      </div>
    </section>
  )
}

export default GalleryHero