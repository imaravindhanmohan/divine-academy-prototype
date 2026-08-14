import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS } from '@/data/academy';
import { SectionHeading, staggerContainer, staggerItem } from '@/components/ui/Primitives';

export default function Programs() {
  return (
    <section id="programs" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Programs"
          title={
            <>
              Training for <span className="gold-text-gradient">Every Journey</span>
            </>
          }
          subtitle="From traditional karate to holistic yoga, each program is crafted to build strength, character, and lifelong wellness."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 gap-6 mt-16"
        >
          {PROGRAMS.map((program) => (
            <motion.div
              key={program.title}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-transparent" />
                <div className="absolute inset-0 bg-ink-900/30 group-hover:bg-ink-900/10 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-7">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:gold-gradient transition-all duration-500">
                    <program.icon className="w-6 h-6 text-gold-400 group-hover:text-ink-900 transition-colors duration-500" />
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-gold-400/60 group-hover:text-gold-400 group-hover:rotate-45 transition-all duration-300" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {program.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 max-w-md">
                  {program.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {program.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full glass text-gold-400/90 border-gold-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover border glow */}
              <div className="absolute inset-0 rounded-3xl border border-gold-400/0 group-hover:border-gold-400/30 transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
