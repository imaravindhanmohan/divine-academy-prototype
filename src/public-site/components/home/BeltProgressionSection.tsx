import { ArrowRight } from 'lucide-react';
import { BeltColor, BELTS } from '@/types';
import { beltColorHex } from '@/utils';

export function BeltProgressionSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Belt Progression
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Your Journey to Black Belt
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Progress through 11 belt levels, each representing new skills,
            knowledge, and personal growth.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {BELTS.map((belt: BeltColor, i: number) => (
            <div key={belt} className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center border-2 transition-all hover:scale-110 cursor-default"
                  style={{
                    borderColor: beltColorHex(belt),
                    backgroundColor: `${beltColorHex(belt)}20`,
                  }}
                >
                  <div
                    className="w-8 h-2.5 rounded-full"
                    style={{ backgroundColor: beltColorHex(belt) }}
                  />
                </div>

                <span className="text-xs text-gray-400 text-center w-16">
                  {belt}
                </span>
              </div>

              {i < BELTS.length - 1 && (
                <ArrowRight
                  size={16}
                  className="text-gold/40 hidden sm:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
