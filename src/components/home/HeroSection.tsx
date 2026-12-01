import { Link } from "react-router-dom"
import { academyInfo } from "../../data/academyInfo"

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_35%)]" />

      <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Welcome To Divine Academy
            </span>
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            {academyInfo.name}
          </h1>

          <p className="mt-6 text-lg font-medium tracking-wide text-[var(--color-gold)] sm:text-xl">
            {academyInfo.tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
            Build strength, discipline, confidence and character through
            structured Karate and Yoga training.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/programs"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--color-gold)] px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              Explore Programs
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              Contact Academy
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection