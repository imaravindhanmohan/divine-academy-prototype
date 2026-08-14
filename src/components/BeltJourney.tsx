import { motion } from 'framer-motion';
import { BELTS } from '@/data/academy';
import { SectionHeading } from '@/components/ui/Primitives';

export default function BeltJourney() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-800/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800/30 to-ink-900" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Belt Journey"
          title={
            <>
              The Path to <span className="gold-text-gradient">Mastery</span>
            </>
          }
          subtitle="Every belt is a milestone. Every milestone is a step toward excellence. Follow the journey from beginner to black belt."
        />

        {/* Desktop timeline */}
        <div className="hidden md:block mt-20 relative">
          {/* Center line */}
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

          <div className="grid grid-cols-7 gap-2">
            {BELTS.map((belt, i) => (
              <motion.div
                key={belt.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                {/* Belt visual */}
                <div className="relative z-10 mb-5">
                  <div
                    className="w-16 h-16 rounded-full border-4 flex items-center justify-center transition-transform duration-300 hover:scale-110"
                    style={{
                      borderColor: belt.color,
                      background: `${belt.color}20`,
                      boxShadow: i === BELTS.length - 1 ? `0 0 30px ${belt.color}40` : 'none',
                    }}
                  >
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ background: belt.color }}
                    />
                  </div>
                </div>
                <h4 className="text-white font-semibold text-sm">{belt.name}</h4>
                <p className="text-gray-500 text-xs mt-1">{belt.desc}</p>

                {/* Progress dot on line */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                  className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full gold-gradient"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden mt-12 relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/30 via-gold-400/20 to-transparent" />
          <div className="flex flex-col gap-6">
            {BELTS.map((belt, i) => (
              <motion.div
                key={belt.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-5 relative"
              >
                <div
                  className="relative z-10 w-12 h-12 rounded-full border-4 flex items-center justify-center shrink-0 bg-ink-900"
                  style={{
                    borderColor: belt.color,
                    boxShadow: i === BELTS.length - 1 ? `0 0 20px ${belt.color}40` : 'none',
                  }}
                >
                  <div className="w-4 h-4 rounded-full" style={{ background: belt.color }} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{belt.name}</h4>
                  <p className="text-gray-500 text-xs">{belt.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
