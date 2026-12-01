function AboutHero() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-black)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-4xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)] sm:text-sm">
              About Divine Academy
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            More Than Training.
            <span className="block text-[var(--color-gold)]">
              A Way of Life.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
            Discover the philosophy, purpose and journey behind Divine
            Academy of Karate & Yoga for Life.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutHero