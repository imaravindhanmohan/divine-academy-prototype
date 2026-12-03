import { Star } from 'lucide-react';
import { Testimonial } from '@/types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Testimonials
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            What Our Families Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="glass-card rounded-2xl p-6 hover:border-gold/30 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-gold fill-gold"
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{t.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black font-bold text-sm">
                  {t.name.charAt(0)}
                </div>

                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>

                  <div className="text-xs text-gray-400">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
