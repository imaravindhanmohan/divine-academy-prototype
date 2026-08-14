import { Phone, Instagram, MapPin, ArrowUp } from 'lucide-react';
import { ACADEMY, NAV_LINKS, BRANCHES } from '@/data/academy';

export default function Footer() {
  return (
    <footer className="relative bg-ink-800/50 border-t border-gold-400/10 pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 to-ink-800/30" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Logo + tagline */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center shadow-gold">
                <span className="font-display font-black text-ink-900 text-xl">D</span>
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-white">Divine Academy</div>
                <div className="text-gold-400/70 text-[10px] uppercase tracking-[0.2em]">
                  Karate & Yoga for Life
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {ACADEMY.tagline}
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={ACADEMY.phoneHref}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gold-400 hover:gold-gradient hover:text-ink-900 transition-all duration-300"
                aria-label="Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={ACADEMY.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gold-400 hover:gold-gradient hover:text-ink-900 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-gold-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Our Branches
            </h4>
            <ul className="flex flex-col gap-3">
              {BRANCHES.map((branch) => (
                <li key={branch.name}>
                  <a
                    href={branch.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-gold-400 transition-colors duration-300 flex items-start gap-2"
                  >
                    <MapPin className="w-4 h-4 text-gold-400/50 mt-0.5 shrink-0" />
                    <span>{branch.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href={ACADEMY.phoneHref}
                  className="text-gray-400 text-sm hover:text-gold-400 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-gold-400/50" />
                  {ACADEMY.phone}
                </a>
              </li>
              <li>
                <a
                  href={ACADEMY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-gold-400 transition-colors flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4 text-gold-400/50" />
                  {ACADEMY.instagramHandle}
                </a>
              </li>
              <li className="text-gray-400 text-sm">
                <span className="text-gold-400/50">3 Branches across Chennai</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Divine Academy of Karate & Yoga for Life. All rights reserved.
          </p>
          <a
            href="#home"
            className="group flex items-center gap-2 text-gray-400 hover:text-gold-400 text-xs transition-colors"
          >
            Back to Top
            <span className="w-8 h-8 rounded-full glass-card flex items-center justify-center group-hover:gold-gradient group-hover:text-ink-900 transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
