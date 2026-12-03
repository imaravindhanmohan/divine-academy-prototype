import { useEffect, useState } from 'react';
import { branchService } from '@/services';
import { Branch } from '@/types';

import { BranchesHeroSection } from './components/branches/BranchesHeroSection';
import { BranchListSection } from './components/branches/BranchListSection';

export function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);

  useEffect(() => {
    setBranches(branchService.getAll());
  }, []);

  return (
    <div className="pt-16 lg:pt-20">
      <BranchesHeroSection />

      <BranchListSection
        branches={branches}
      />
    </div>
  );
}