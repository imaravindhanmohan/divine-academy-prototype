import { motion } from 'framer-motion';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { CTA_BUTTONS, ACADEMY } from '@/data/academy';
import { Reveal } from '@/components/ui/Primitives';

const CTA_BG =
  'https://images.pexels.com/photos/38754336/pexels-photo-38754336.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={CTA_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink-900/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/90" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full bg-gold-400/10 blur-[120px] animate-pulse-gold" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-gold" />
            <span className="text-gold-400 text-xs font-semibold uppercase tracking-[0.2em]">
              Enrollment Open
            </span>
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Start Your <span className="gold-text-gradient">Martial Arts</span>
            <br /> Journey Today
          </h2>

          <p className="text-gray-300 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Build confidence, discipline, strength, and lifelong skills. Your transformation
            begins the moment you step on the mat.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {CTA_BUTTONS.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                className={`group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 overflow-hidden ${
                  btn.primary
                    ? 'gold-gradient text-ink-900 hover:shadow-gold-lg'
                    : 'border border-gold-400/40 text-gold-400 hover:bg-gold-400/10 hover:border-gold-400'
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {btn.primary && <Phone className="w-4 h-4" />}
                  {btn.label}
                  {!btn.primary && (
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  )}
                </span>
                {btn.primary && (
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-8 text-gray-500 text-sm">
            <MapPin className="w-4 h-4 text-gold-400/50" />
            <span>{ACADEMY.phone}</span>
            <span className="mx-2">·</span>
            <span>3 Branches in Chennai</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
