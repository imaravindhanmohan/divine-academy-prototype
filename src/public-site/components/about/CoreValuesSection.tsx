import { Target, Heart, BookOpen, Users, LucideIcon } from 'lucide-react';

interface CoreValue {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const values: CoreValue[] = [
  {
    icon: Target,
    title: 'Discipline',
    desc: 'Building self-control and mental fortitude through consistent practice.',
  },
  {
    icon: Heart,
    title: 'Respect',
    desc: 'Honoring tradition, instructors, fellow students, and oneself.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge',
    desc: 'Deep understanding of techniques, philosophy, and self-awareness.',
  },
  {
    icon: Users,
    title: 'Community',
    desc: 'A supportive environment where everyone grows together.',
  },
];

export function CoreValuesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Core Values
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            What We Stand For
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/15 flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Icon
                    className="text-gold"
                    size={32}
                  />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {value.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}