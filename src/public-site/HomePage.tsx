import { Award, Heart, MapPin, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  branchService,
  testimonialService,
  programService,
  cmsService,
  studentService,
} from '@/services';

import {
  Branch,
  Testimonial,
  Program,
  CMSContent,
} from '@/types';

import { HeroSection } from './components/home/HeroSection';
import { AcademyIntroSection } from './components/home/AcademyIntroSection';
import { WhyChooseUsSection } from './components/home/WhyChooseUsSection';
import { ProgramsSection } from './components/home/ProgramsSection';
import { BeltProgressionSection } from './components/home/BeltProgressionSection';
import { BranchesSection } from './components/home/BranchesSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { GallerySection } from './components/home/GallerySection';
import { ContactCTASection } from './components/home/ContactCTASection';

export function HomePage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [cms, setCms] = useState<CMSContent | null>(null);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    setBranches(branchService.getAll());
    setTestimonials(testimonialService.getAll());
    setPrograms(programService.getAll());
    setCms(cmsService.get());

    setStudentCount(
      studentService
        .getAll()
        .filter((student) => student.status === 'active').length
    );
  }, []);

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Expert Instructors',
      desc: 'Learn from certified black belt masters with years of teaching experience.',
    },
    {
      icon: Users,
      title: 'All Ages Welcome',
      desc: 'Programs designed for kids, teens, and adults at every skill level.',
    },
    {
      icon: MapPin,
      title: '3 Branches in Chennai',
      desc: 'Convenient locations at Thiruvanmiyur, Kottivakkam, and Triplicane.',
    },
    {
      icon: Heart,
      title: 'Holistic Approach',
      desc: 'Combining physical karate training with mental yoga wellness.',
    },
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <HeroSection
        studentCount={studentCount}
        heroSubtitle={cms?.heroSubtitle}
      />

      <AcademyIntroSection
        aboutHistory={cms?.aboutHistory}
      />

      <WhyChooseUsSection
        items={whyChooseUs}
      />

      <ProgramsSection
        programs={programs}
      />

      <BeltProgressionSection />

      <BranchesSection
        branches={branches}
      />

      <TestimonialsSection
        testimonials={testimonials}
      />

      <GallerySection />

      <ContactCTASection />
    </div>
  );
}