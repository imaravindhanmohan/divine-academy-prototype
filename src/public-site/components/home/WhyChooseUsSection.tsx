import { LucideIcon } from 'lucide-react';

interface WhyChooseUsItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface WhyChooseUsSectionProps {
  items: WhyChooseUsItem[];
}

export function WhyChooseUsSection({
  items,
}: WhyChooseUsSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Why Choose Us
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            The Divine Academy Advantage
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-6 hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                <item.icon className="text-gold" size={28} />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
