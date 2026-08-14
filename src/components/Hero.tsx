import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_STATS, ACADEMY } from '@/data/academy';
import { GoldButton, Counter } from '@/components/ui/Primitives';

const HERO_BG =
  'https://images.pexels.com/photos/7988370/pexels-photo-7988370.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt="Martial arts training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/70 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/40 to-transparent" />
      </div>

      {/* Floating gold orbs */}
      <div className="absolute top-1/4 right-20 w-72 h-72 rounded-full bg-gold-400/10 blur-[120px] animate-pulse-gold" />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-gold-600/10 blur-[100px] animate-pulse-gold" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-gold-400" />
          <span className="text-gold-400 text-xs font-semibold uppercase tracking-[0.3em]">
            {ACADEMY.tagline}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] max-w-4xl"
        >
          Build Strength.
          <br />
          Master Discipline.
          <br />
          <span className="gold-text-gradient">Become Unstoppable.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="text-gray-300 text-lg sm:text-xl mt-6 max-w-xl leading-relaxed"
        >
          Professional Karate and Yoga Training for Children, Teens, and Adults.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center gap-4 mt-10"
        >
          <GoldButton href="#contact">
            Join Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </GoldButton>
          <GoldButton href="#programs" variant="outline">
            Explore Programs
          </GoldButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-16 max-w-3xl glass rounded-2xl overflow-hidden"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-6 text-center bg-ink-900/40 hover:bg-gold-400/5 transition-colors duration-300"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold gold-text-gradient">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 text-xs sm:text-sm mt-2 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-gold-400/60"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
