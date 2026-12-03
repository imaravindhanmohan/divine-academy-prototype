import { Eye, Heart, Target } from 'lucide-react';

interface MissionVisionPhilosophySectionProps {
  mission?: string;
  vision?: string;
  philosophy?: string;
}

export function MissionVisionPhilosophySection({
  mission,
  vision,
  philosophy,
}: MissionVisionPhilosophySectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-8 hover:border-gold/30 transition-all">
          <div className="w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
            <Target className="text-gold" size={28} />
          </div>

          <h3 className="text-xl font-semibold text-gold-light mb-3">
            Our Mission
          </h3>

          <p className="text-gray-400 leading-relaxed text-sm">
            {mission}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 hover:border-gold/30 transition-all">
          <div className="w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
            <Eye className="text-gold" size={28} />
          </div>

          <h3 className="text-xl font-semibold text-gold-light mb-3">
            Our Vision
          </h3>

          <p className="text-gray-400 leading-relaxed text-sm">
            {vision}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 hover:border-gold/30 transition-all">
          <div className="w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
            <Heart className="text-gold" size={28} />
          </div>

          <h3 className="text-xl font-semibold text-gold-light mb-3">
            Our Philosophy
          </h3>

          <p className="text-gray-400 leading-relaxed text-sm">
            {philosophy}
          </p>
        </div>
      </div>
    </section>
  );
}