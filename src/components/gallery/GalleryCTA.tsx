import { Link } from "react-router-dom"

function GalleryCTA() {
  return (
    <section className="bg-[var(--color-black)]">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-card)]">
          <span className="text-xl font-bold text-[var(--color-gold)]">
            D
          </span>
        </div>

        <h2 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Be Part Of The{" "}
          <span className="text-[var(--color-gold)]">
            Journey
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
          Every training session creates a new moment of growth.
          Start your journey with Divine Academy today.
        </p>

        <Link
          to="/contact"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-[var(--color-gold)] px-7 py-3.5 text-sm font-semibold text-[var(--color-black)] transition-all duration-300 hover:opacity-90"
        >
          Join The Academy
        </Link>
      </div>
    </section>
  )
}

export default GalleryCTA