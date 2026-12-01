function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Branches", path: "/branches" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ]

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-black-soft)]">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Academy Information */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold)] bg-[var(--color-card)]">
                <span className="text-lg font-bold text-[var(--color-gold)]">
                  D
                </span>
              </div>

              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-[var(--color-gold)]">
                  DIVINE
                </p>

                <p className="text-xs tracking-[0.12em] text-white">
                  ACADEMY
                </p>
              </div>
            </div>

            <h2 className="max-w-md text-xl font-semibold text-white">
              Divine Academy of Karate & Yoga for Life
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--color-muted)]">
              Discipline, strength and character through the practice of
              Karate and Yoga.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Quick Links
            </h3>

            <nav className="grid grid-cols-2 gap-x-6 gap-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  className="text-sm text-[var(--color-muted)] transition-colors duration-300 hover:text-[var(--color-gold)]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Contact
            </h3>

            <div className="space-y-4 text-sm text-[var(--color-muted)]">
              <p>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)]">
                  Phone
                </span>
                <span className="mt-1 block">
                  Contact details coming soon
                </span>
              </p>

              <p>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)]">
                  Email
                </span>
                <span className="mt-1 block">
                  Contact details coming soon
                </span>
              </p>

              <p>
                <span className="block text-xs uppercase tracking-wider text-[var(--color-gold)]">
                  Locations
                </span>
                <span className="mt-1 block">
                  Thiruvanmiyur · Kottivakkam · Triplicane
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <p className="text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} Divine Academy of Karate & Yoga for
            Life. All rights reserved.
          </p>

          <p className="text-xs text-[var(--color-muted)]">
            Discipline <span className="text-[var(--color-gold)]">•</span>{" "}
            Strength <span className="text-[var(--color-gold)]">•</span>{" "}
            Character
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer