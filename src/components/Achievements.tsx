import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '@/data/academy';
import { Counter, staggerContainer, staggerItem } from '@/components/ui/Primitives';

const BG_IMAGE =
  'https://images.pexels.com/photos/8038507/pexels-photo-8038507.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={BG_IMAGE} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink-900/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 justify-center">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-400 text-xs font-semibold uppercase tracking-[0.3em]">
              Our Achievements
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4">
            Numbers That <span className="gold-text-gradient">Speak</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.label}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-8 text-center hover:border-gold-400/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-ink-700 border border-gold-400/20 flex items-center justify-center mx-auto mb-5 group-hover:gold-gradient transition-all duration-500">
                <item.icon className="w-7 h-7 text-gold-400 group-hover:text-ink-900 transition-colors duration-500" />
              </div>
              <div className="font-display text-4xl sm:text-5xl font-bold gold-text-gradient">
                <Counter value={item.value} suffix={item.suffix} />
              </div>
              <div className="text-gray-400 text-sm mt-3 uppercase tracking-wider">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
