import { Swords, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '@/data/images';

interface AcademyIntroSectionProps {
  aboutHistory?: string;
}

export function AcademyIntroSection({
  aboutHistory,
}: AcademyIntroSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={IMAGES.karateDojo}
              alt="Karate Training"
              className="rounded-2xl w-full h-64 object-cover border border-gold/10"
            />

            <img
              src={IMAGES.yoga1}
              alt="Yoga Training"
              className="rounded-2xl w-full h-64 object-cover mt-8 border border-gold/10"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-5 w-48 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                <Swords className="text-black" size={24} />
              </div>

              <div>
                <div className="text-2xl font-bold text-gold-light">
                  2-in-1
                </div>

                <div className="text-xs text-gray-400">
                  Karate + Yoga
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Welcome to Divine Academy
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Where Discipline Meets Inner Peace
          </h2>

          <p className="text-gray-400 leading-relaxed mb-6">
            {aboutHistory}
          </p>

          <div className="flex flex-col gap-3">
            {[
              'Traditional Shotokan karate training',
              'Authentic yoga and meditation practice',
              'Structured belt progression system',
              'Certified and experienced instructors',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  className="text-gold shrink-0"
                  size={20}
                />

                <span className="text-gray-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
