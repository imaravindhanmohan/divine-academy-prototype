import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Branch } from '@/types';
import { studentService } from '@/services';

interface BranchesSectionProps {
  branches: Branch[];
}

export function BranchesSection({
  branches,
}: BranchesSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Our Branches
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold text-white">
          Find Us Across Chennai
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {branches.map((branch) => {
          const count = studentService
            .getByBranch(branch.id)
            .filter((s) => s.status === 'active').length;

          return (
            <div
              key={branch.id}
              className="glass-card rounded-2xl p-6 hover:border-gold/30 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={24} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {branch.name}
                  </h3>

                  <p className="text-xs text-gold mt-1">
                    {count} Active Students
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-3">
                {branch.address}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar size={14} className="text-gold" />
                <span>{branch.schedule}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-8">
        <Link
          to="/branches"
          className="inline-flex items-center gap-2 text-gold hover:text-gold-light"
        >
          View All Branches <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
