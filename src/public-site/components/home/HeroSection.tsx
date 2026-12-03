import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { IMAGES } from '@/data/images';

interface HeroSectionProps {
  studentCount: number;
  heroSubtitle?: string;
}

export function HeroSection({
  studentCount,
  heroSubtitle,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroKarate}
          alt="Karate"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black-primary/80 via-black-primary/70 to-black-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-black-primary via-transparent to-black-primary/50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-3xl animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-6">
            <Sparkles size={14} className="text-gold" />
            <span className="text-xs text-gold-light font-medium">
              Premier Martial Arts & Yoga Academy in Chennai
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Divine Academy of</span>
            <br />
            <span className="gold-text-gradient">Karate & Yoga</span>
            <br />
            <span className="text-white">for Life</span>
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl">
            {heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-7 py-3.5 gold-gradient text-black font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
            >
              Explore Programs <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 glass border border-gold/30 text-gold-light font-semibold rounded-xl hover:border-gold/60 transition-all"
            >
              Book a Trial Class
            </Link>
          </div>

          <div className="flex flex-wrap gap-8 mt-12">
            <div>
              <div className="text-3xl font-bold gold-text-gradient">
                {studentCount}+
              </div>
              <div className="text-sm text-gray-400">
                Active Students
              </div>
            </div>

            <div>
              <div className="text-3xl font-bold gold-text-gradient">3</div>
              <div className="text-sm text-gray-400">Branches</div>
            </div>

            <div>
              <div className="text-3xl font-bold gold-text-gradient">10+</div>
              <div className="text-sm text-gray-400">
                Years Experience
              </div>
            </div>

            <div>
              <div className="text-3xl font-bold gold-text-gradient">11</div>
              <div className="text-sm text-gray-400">
                Belt Levels
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}