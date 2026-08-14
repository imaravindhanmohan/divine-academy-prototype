import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { BRANCHES } from '@/data/academy';
import { SectionHeading, staggerContainer, staggerItem } from '@/components/ui/Primitives';

export default function Branches() {
  return (
    <section id="branches" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Branches"
          title={
            <>
              Three Locations, <span className="gold-text-gradient">One Standard</span>
            </>
          }
          subtitle="Find a Divine Academy branch near you. The same premium training experience across all our locations."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {BRANCHES.map((branch) => (
            <motion.div
              key={branch.name}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden glass-card hover:border-gold-400/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                <div className="absolute top-4 left-4 glass rounded-full px-3 py-1.5 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <span className="text-xs text-gray-300">{branch.address}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  {branch.name}
                </h3>
                <p className="text-gray-500 text-sm mb-5">
                  Professional karate & yoga training in a premium environment.
                </p>
                <a
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 text-gold-400 text-sm font-semibold hover:text-gold-300 transition-colors"
                >
                  View on Google Maps
                  <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
