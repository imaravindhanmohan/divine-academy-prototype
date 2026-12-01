function OurStory() {
  return (
    <section className="bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-gold)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                Our Story
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built Through
              <span className="block text-[var(--color-gold)]">
                Discipline & Dedication
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[var(--color-muted)] sm:text-lg">
            <p>
              Divine Academy of Karate & Yoga for Life was created with a
              simple purpose: to help individuals become stronger in body,
              sharper in mind, and better in character.
            </p>

            <p>
              Through structured martial arts and yoga training, we create
              an environment where students can develop discipline,
              confidence, respect, focus, and physical fitness.
            </p>

            <p>
              Our approach goes beyond learning techniques. Every training
              session is an opportunity to develop habits and values that
              can be carried into everyday life.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory