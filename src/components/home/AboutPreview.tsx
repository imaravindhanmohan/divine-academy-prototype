import { Link } from "react-router-dom"

function AboutPreview() {
  return (
    <section className="bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* About Content */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-gold)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
                About Divine Academy
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              More Than Training.
              <span className="block text-[var(--color-gold)]">
                A Way of Life.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[var(--color-muted)]">
              Divine Academy of Karate & Yoga for Life is built around
              discipline, strength and character. Our training combines
              traditional martial arts with the balance and mindfulness of
              Yoga.
            </p>

            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
              We believe training should develop more than physical
              ability. It should build confidence, focus, respect and the
              discipline to face everyday challenges.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-gold)] transition-all duration-300 hover:bg-[var(--color-gold)] hover:text-[var(--color-black)]"
            >
              Learn More About Us
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Philosophy Card */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl border border-[var(--color-gold)]/10" />

            <div className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-black)]">
                <span className="text-2xl font-bold text-[var(--color-gold)]">
                  D
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-white">
                Our Philosophy
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                Discipline creates consistency. Strength creates confidence.
                Character creates the foundation for a meaningful life.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--color-border)] pt-6">
                <div className="text-center">
                  <p className="text-lg font-bold text-[var(--color-gold)]">
                    01
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    Discipline
                  </p>
                </div>

                <div className="border-x border-[var(--color-border)] text-center">
                  <p className="text-lg font-bold text-[var(--color-gold)]">
                    02
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    Strength
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-lg font-bold text-[var(--color-gold)]">
                    03
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    Character
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview