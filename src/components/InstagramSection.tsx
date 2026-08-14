import { motion } from 'framer-motion';
import { Instagram, Heart } from 'lucide-react';
import { ACADEMY } from '@/data/academy';
import { Reveal } from '@/components/ui/Primitives';

const INSTA_IMAGES = [
  'https://images.pexels.com/photos/8038029/pexels-photo-8038029.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/6648583/pexels-photo-6648583.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/7988769/pexels-photo-7988769.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/10655504/pexels-photo-10655504.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/8042000/pexels-photo-8042000.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/6799564/pexels-photo-6799564.jpeg?auto=compress&cs=tinysrgb&w=400',
];

export default function InstagramSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" />
              <span className="text-gold-400 text-xs font-semibold uppercase tracking-[0.3em]">
                Social Media
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Follow Our <span className="gold-text-gradient">Journey</span>
            </h2>
            <p className="text-gray-400 mt-5 leading-relaxed max-w-md">
              Stay connected with daily training moments, student achievements, event updates,
              and behind-the-scenes content from all our branches.
            </p>

            <a
              href={ACADEMY.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-full gold-gradient text-ink-900 font-semibold text-sm hover:shadow-gold-lg transition-all duration-300 overflow-hidden relative"
            >
              <Instagram className="w-5 h-5 relative z-10" />
              <span className="relative z-10">{ACADEMY.instagramHandle}</span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </a>
          </Reveal>

          {/* Right: Instagram grid */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-3 gap-3">
              {INSTA_IMAGES.map((src, i) => (
                <motion.a
                  key={i}
                  href={ACADEMY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ scale: 1.05 }}
                  className={`relative rounded-xl overflow-hidden group ${
                    i === 0 ? 'row-span-2 h-full' : 'aspect-square'
                  }`}
                >
                  <img
                    src={src}
                    alt="Instagram post"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-ink-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
