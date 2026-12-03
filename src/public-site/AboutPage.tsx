import { AboutHeroSection } from './components/about/AboutHeroSection';
import { MissionVisionPhilosophySection } from './components/about/MissionVisionPhilosophySection';
import { CoreValuesSection } from './components/about/CoreValuesSection';
import { TrainingMethodologySection } from './components/about/TrainingMethodologySection';
import { InstructorsSection } from './components/about/InstructorsSection';

export function AboutPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <AboutHeroSection />

      <MissionVisionPhilosophySection />

      <CoreValuesSection />

      <TrainingMethodologySection />

      <InstructorsSection />
    </div>
  );
}