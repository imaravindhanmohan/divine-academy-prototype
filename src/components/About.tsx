import { motion } from 'framer-motion';
import { ABOUT_VALUES, FEATURES } from '@/data/academy';
import { Reveal, SectionHeading, staggerContainer, staggerItem } from '@/components/ui/Primitives';

const ABOUT_IMAGE =
  'https://images.pexels.com/photos/8038022/pexels-photo-8038022.jpeg?auto=compress&cs=tinysrgb&w=900';
const ABOUT_IMAGE_2 =
  'https://images.pexels.com/photos/7045430/pexels-photo-7045430.jpeg?auto=compress&cs=tinysrgb&w=600';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <SectionHeading
          eyebrow="Our Philosophy"
          title={
            <>
              Where <span className="gold-text-gradient">Character</span> Meets
              <br className="hidden sm:block" /> Martial Excellence
            </>
          }
          subtitle="At Divine Academy, we go beyond physical training. We shape individuals who carry discipline, respect, and confidence into every aspect of life."
        />

        {/* Story + images */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src={ABOUT_IMAGE}
                  alt="Martial arts training"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute -bottom-8 -right-4 sm:-right-8 w-44 h-44 rounded-2xl overflow-hidden border-4 border-ink-900 shadow-2xl"
              >
                <img
                  src={ABOUT_IMAGE_2}
                  alt="Young martial artist"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border border-gold-400/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center">
                  <span className="font-display font-black text-ink-900 text-2xl">道</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <h3 className="font-display text-3xl font-bold text-white leading-tight">
                A Journey of <span className="gold-text-gradient">Transformation</span>
              </h3>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-gray-400 mt-5 leading-relaxed">
                For years, Divine Academy of Karate & Yoga for Life has been dedicated to
                nurturing not just martial artists, but complete individuals. Our holistic
                approach blends the ancient traditions of karate and yoga with modern training
                methodologies, creating an environment where students of all ages discover their
                inner strength.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-gray-400 mt-4 leading-relaxed">
                From children taking their first steps on the mat to adults seeking lifelong
                wellness, every student is guided with personal attention, unwavering patience,
                and a commitment to excellence.
              </p>
            </Reveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid sm:grid-cols-2 gap-4 mt-8"
            >
              {ABOUT_VALUES.slice(0, 4).map((value) => (
                <motion.div
                  key={value.title}
                  variants={staggerItem}
                  className="glass-card rounded-xl p-4 hover:border-gold-400/30 transition-colors duration-300"
                >
                  <value.icon className="w-6 h-6 text-gold-400 mb-2" />
                  <h4 className="text-white font-semibold text-sm">{value.title}</h4>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Values grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-20"
        >
          {ABOUT_VALUES.map((value) => (
            <motion.div
              key={value.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group relative glass-card rounded-2xl p-7 hover:border-gold-400/30 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gold-400/5 group-hover:bg-gold-400/10 transition-colors duration-500" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-6 h-6 text-ink-900" />
                </div>
                <h4 className="font-display text-xl font-bold text-white mb-2">{value.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
