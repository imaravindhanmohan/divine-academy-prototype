import {
  Swords,
  Flower2,
  Dumbbell,
  Users,
  CheckCircle2,
} from 'lucide-react';

import { Program } from '@/types';
import { PROGRAM_IMAGES } from '@/data/images';

interface ProgramListSectionProps {
  programs: Program[];
}

export function ProgramListSection({
  programs,
}: ProgramListSectionProps) {
  const getIcon = (category: string) => {
    if (category === 'karate') return Swords;
    if (category === 'yoga') return Flower2;
    return Dumbbell;
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-12">
        {programs.map((program, idx) => {
          const Icon = getIcon(program.category);
          const reversed = idx % 2 === 1;

          return (
            <div
              key={program.id}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                reversed ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className="relative [direction:ltr]">
                <div className="rounded-3xl overflow-hidden border border-gold/10 group">
                  <img
                    src={
                      PROGRAM_IMAGES[program.id] ||
                      PROGRAM_IMAGES['p-karate']
                    }
                    alt={program.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center shadow-lg">
                  <Icon className="text-black" size={32} />
                </div>
              </div>

              <div className="[direction:ltr]">
                <span className="text-xs text-gold uppercase tracking-wider font-medium">
                  {program.category}
                </span>

                <h2 className="text-3xl font-bold text-white mt-2 mb-4">
                  {program.title}
                </h2>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {program.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gold-light mb-3 uppercase tracking-wider">
                    Benefits
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    {program.benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-gold shrink-0"
                        />

                        <span className="text-sm text-gray-300">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 rounded-xl glass">
                  <Users size={20} className="text-gold" />

                  <div>
                    <span className="text-xs text-gray-400">
                      Age Group:{' '}
                    </span>

                    <span className="text-sm text-white font-medium">
                      {program.ageGroups}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}