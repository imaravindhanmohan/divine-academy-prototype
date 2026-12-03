import { Link } from 'react-router-dom';
import { ArrowRight, Swords, Flower2, Dumbbell } from 'lucide-react';
import { Program } from '@/types';
import { IMAGES, PROGRAM_IMAGES } from '@/data/images';

interface ProgramsSectionProps {
  programs: Program[];
}

export function ProgramsSection({
  programs,
}: ProgramsSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Our Programs
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold text-white">
          Training for Every Journey
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.slice(0, 3).map((program) => (
          <div
            key={program.id}
            className="glass-card rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 group"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={PROGRAM_IMAGES[program.id] || IMAGES.karate1}
                alt={program.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                {program.category === 'karate' ? (
                  <Swords size={18} className="text-gold" />
                ) : program.category === 'yoga' ? (
                  <Flower2 size={18} className="text-gold" />
                ) : (
                  <Dumbbell size={18} className="text-gold" />
                )}

                <span className="text-xs text-gold uppercase tracking-wider">
                  {program.category}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {program.title}
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">
                {program.description}
              </p>

              <Link
                to="/programs"
                className="text-sm text-gold hover:text-gold-light inline-flex items-center gap-1"
              >
                Learn More <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
