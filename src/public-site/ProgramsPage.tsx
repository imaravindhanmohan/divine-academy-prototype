import { useEffect, useState } from 'react';
import { programService } from '@/services';
import { Program } from '@/types';

import { ProgramsHeroSection } from './components/programs/ProgramsHeroSection';
import { ProgramListSection } from './components/programs/ProgramListSection';
import { ClassScheduleSection } from './components/programs/ClassScheduleSection';

export function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    setPrograms(programService.getAll());
  }, []);

  return (
    <div className="pt-16 lg:pt-20">
      <ProgramsHeroSection />

      <ProgramListSection
        programs={programs}
      />

      <ClassScheduleSection />
    </div>
  );
}