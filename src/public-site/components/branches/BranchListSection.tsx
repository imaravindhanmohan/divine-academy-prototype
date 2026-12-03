import { Calendar, MapPin, Phone, Users } from 'lucide-react';
import { Branch } from '@/types';
import { studentService } from '@/services';

interface BranchListSectionProps {
  branches: Branch[];
}

export function BranchListSection({
  branches,
}: BranchListSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch) => {
          const students = studentService.getByBranch(branch.id);

          const activeCount = students.filter(
            (student) => student.status === 'active'
          ).length;

          const instructor =
            students.find((student) => student.isPromotedToInstructor) ||
            students.find((student) =>
              ['DK003', 'DK006'].includes(student.id)
            );

          return (
            <div
              key={branch.id}
              className="glass-card rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="h-2 gold-gradient" />

              <div className="p-6">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gold/15 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                    <MapPin
                      className="text-gold"
                      size={28}
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {branch.name}
                    </h3>

                    <p className="text-xs text-gold mt-1">
                      Divine Academy Branch
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={16}
                      className="text-gold/60 mt-0.5 shrink-0"
                    />

                    <p className="text-sm text-gray-400 leading-relaxed">
                      {branch.address}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      size={16}
                      className="text-gold/60 mt-0.5 shrink-0"
                    />

                    <p className="text-sm text-gray-400">
                      {branch.contact}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar
                      size={16}
                      className="text-gold/60 mt-0.5 shrink-0"
                    />

                    <p className="text-sm text-gray-400">
                      {branch.schedule}
                    </p>
                  </div>

                  {instructor && (
                    <div className="flex items-start gap-3">
                      <Users
                        size={16}
                        className="text-gold/60 mt-0.5 shrink-0"
                      />

                      <div>
                        <p className="text-sm text-gray-400">
                          Instructor:{' '}
                          <span className="text-white">
                            {instructor.fullName}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <Users
                      size={18}
                      className="text-gold"
                    />

                    <span className="text-2xl font-bold gold-text-gradient">
                      {activeCount}
                    </span>

                    <span className="text-sm text-gray-400">
                      Students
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