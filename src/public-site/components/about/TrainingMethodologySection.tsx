import {
  Swords,
  Flower2,
  Dumbbell,
  Heart,
  LucideIcon,
} from 'lucide-react';

interface TrainingMethod {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const methodology: TrainingMethod[] = [
  {
    icon: Swords,
    title: 'Kihon (Basics)',
    desc: 'Foundation of stances, punches, kicks, and blocks practiced relentlessly.',
  },
  {
    icon: Flower2,
    title: 'Kata (Forms)',
    desc: 'Pre-arranged sequences that develop muscle memory, balance, and power.',
  },
  {
    icon: Dumbbell,
    title: 'Kumite (Sparring)',
    desc: 'Controlled fighting practice that builds reflexes, timing, and strategy.',
  },
  {
    icon: Heart,
    title: 'Yoga Integration',
    desc: 'Yoga sessions complement karate with flexibility, breathing, and mental focus.',
  },
];

export function TrainingMethodologySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Training Methodology
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold text-white">
          How We Train
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {methodology.map((method) => {
          const Icon = method.icon;

          return (
            <div
              key={method.title}
              className="glass-card rounded-2xl p-6 flex gap-4 hover:border-gold/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
                <Icon
                  className="text-gold"
                  size={24}
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {method.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {method.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}