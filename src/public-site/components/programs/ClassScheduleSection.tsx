import { Calendar } from 'lucide-react';

export function ClassScheduleSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-4xl mx-auto text-center">
        <Calendar
          className="text-gold mx-auto mb-4"
          size={40}
        />

        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
          Class Schedule
        </h2>

        <p className="text-gray-400 mb-8">
          Classes are held twice a week at all branches.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="glass-card rounded-xl p-6">
            <div className="text-2xl font-bold gold-text-gradient mb-1">
              Wednesday
            </div>

            <div className="text-sm text-gray-400">
              Evening Sessions
            </div>
          </div>

          <div className="glass-card rounded-xl p-6">
            <div className="text-2xl font-bold gold-text-gradient mb-1">
              Saturday
            </div>

            <div className="text-sm text-gray-400">
              Morning Sessions
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}