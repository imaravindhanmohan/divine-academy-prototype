import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { CONTACT_CARDS, BRANCHES, ACADEMY } from '@/data/academy';
import { SectionHeading, staggerContainer, staggerItem } from '@/components/ui/Primitives';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title={
            <>
              Begin Your <span className="gold-text-gradient">Journey</span> With Us
            </>
          }
          subtitle="Reach out today — whether you're ready to enroll or simply curious, we're here to guide you."
        />

        {/* Contact cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-3 gap-5 mt-16"
        >
          {CONTACT_CARDS.map((card) => (
            <motion.a
              key={card.label}
              variants={staggerItem}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -6 }}
              className="group glass-card rounded-2xl p-7 text-center hover:border-gold-400/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                <card.icon className="w-7 h-7 text-ink-900" />
              </div>
              <h4 className="text-gold-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
                {card.label}
              </h4>
              <p className="text-white font-medium text-sm break-words">{card.value}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* Branches list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 glass rounded-3xl p-8 sm:p-10"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Visit Any of Our Branches
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                With three locations across Chennai, premium martial arts and yoga training is
                always within reach. Click any branch to open Google Maps directions.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {BRANCHES.map((branch) => (
                <a
                  key={branch.name}
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-5 py-4 rounded-xl bg-ink-700/50 border border-white/5 hover:border-gold-400/30 transition-all duration-300"
                >
                  <div>
                    <div className="text-white font-semibold text-sm">{branch.name}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{branch.address}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gold-400/50 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
