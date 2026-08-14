import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-ink-900 flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Spinning ring with logo */}
            <div className="relative w-20 h-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-gold-400/20 border-t-gold-400"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center"
                >
                  <span className="font-display font-black text-ink-900 text-xl">D</span>
                </motion.div>
              </div>
            </div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="font-display font-bold text-white text-lg">
                Divine Academy
              </div>
              <div className="text-gold-400/70 text-[10px] uppercase tracking-[0.3em] mt-1">
                Karate & Yoga for Life
              </div>
            </motion.div>

            {/* Loading bar */}
            <div className="w-40 h-0.5 bg-ink-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full gold-gradient"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
