import { useEffect, useState } from 'react';
import { Student } from '@/types';
import { studentService } from '@/services';
import { IMAGES } from '@/data/images';

export function InstructorsSection() {
  const [instructors, setInstructors] = useState<Student[]>([]);

  useEffect(() => {
    setInstructors(
      studentService
        .getAll()
        .filter(
          (student) =>
            student.isPromotedToInstructor ||
            ['DK003', 'DK006'].includes(student.id)
        )
    );
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
            Our Instructors
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Meet the Masters
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((instructor, index) => (
            <div
              key={instructor.id}
              className="glass-card rounded-2xl overflow-hidden hover:border-gold/30 transition-all group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={
                    [
                      IMAGES.instructor1,
                      IMAGES.instructor2,
                      IMAGES.instructor3,
                    ][index % 3]
                  }
                  alt={instructor.fullName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  {instructor.fullName}
                </h3>

                <p className="text-sm text-gold mt-1">
                  Senior Instructor
                </p>

                <p className="text-sm text-gray-400 mt-3">
                  {instructor.notes ||
                    'Dedicated martial artist with years of training experience.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}