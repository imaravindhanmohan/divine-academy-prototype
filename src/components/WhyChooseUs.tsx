import { motion } from 'framer-motion';
import { FEATURES } from '@/data/academy';
import { SectionHeading, staggerContainer, staggerItem } from '@/components/ui/Primitives';

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink-800/50">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800/30 to-ink-900" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              The <span className="gold-text-gradient">Divine</span> Difference
            </>
          }
          subtitle="Six reasons families and individuals across Chennai trust us with their martial arts journey."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-16"
        >
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              className="group relative glass-card rounded-2xl p-7 hover:border-gold-400/30 transition-all duration-300"
            >
              {/* Number watermark */}
              <span className="absolute top-4 right-5 font-display text-6xl font-black text-white/[0.03] group-hover:text-gold-400/10 transition-colors duration-500">
                0{i + 1}
              </span>

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-ink-700 border border-gold-400/20 flex items-center justify-center mb-5 group-hover:border-gold-400/50 group-hover:shadow-gold transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-gold-400/0 via-gold-400/30 to-gold-400/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
