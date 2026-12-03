import { useEffect, useState } from 'react';
import { cmsService, branchService } from '@/services';
import { CMSContent, Branch } from '@/types';

import { ContactHeroSection } from './components/contact/ContactHeroSection';
import { ContactFormSection } from './components/contact/ContactFormSection';
import { AcademyContactInfoSection } from './components/contact/AcademyContactInfoSection';
import { ContactMapSection } from './components/contact/ContactMapSection';

export function ContactPage() {
  const [cms, setCms] = useState<CMSContent | null>(null);
  const [branches, setBranches] = useState<Branch[]>([]);

  useEffect(() => {
    setCms(cmsService.get());
    setBranches(branchService.getAll());
  }, []);

  return (
    <div className="pt-16 lg:pt-20">
      <ContactHeroSection />

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          <ContactFormSection />

          <AcademyContactInfoSection
            cms={cms}
            branches={branches}
          />
        </div>

        <ContactMapSection />
      </section>
    </div>
  );
}