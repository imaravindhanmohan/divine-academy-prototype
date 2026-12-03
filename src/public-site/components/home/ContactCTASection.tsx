import { Link } from 'react-router-dom';
import { ArrowRight, Shield } from 'lucide-react';

export function ContactCTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 gold-gradient opacity-5" />

          <div className="relative">
            <Shield className="text-gold mx-auto mb-6" size={48} />

            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              Begin Your Martial Arts Journey Today
            </h2>

            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join our academy and transform your life through the discipline
              of karate and the peace of yoga. Your first trial class is free.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 gold-gradient text-black font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
              >
                Book Free Trial
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+919840012345"
                className="inline-flex items-center gap-2 px-8 py-3.5 glass border border-gold/30 text-gold-light font-semibold rounded-xl hover:border-gold/60 transition-all"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
