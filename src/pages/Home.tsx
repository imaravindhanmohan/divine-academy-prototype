import HeroSection from "../components/home/HeroSection"
import StatisticsSection from "../components/home/StatisticsSection"
import ProgramsPreview from "../components/home/ProgramsPreview"
import AboutPreview from "../components/home/AboutPreview"
import BranchesPreview from "../components/home/BranchesPreview"

function Home() {
  return (
    <main>
      <HeroSection />
      <StatisticsSection />
      <ProgramsPreview />
      <AboutPreview />
      <BranchesPreview />
    </main>
  )
}

export default Home