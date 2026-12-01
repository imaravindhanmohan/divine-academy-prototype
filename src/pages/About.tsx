import PageContainer from "../components/PageContainer"
import AboutHero from "../components/about/AboutHero"
import OurStory from "../components/about/OurStory"
import Philosophy from "../components/about/Philosophy"
import Development from "../components/about/Development"

function About() {
  return (
    <PageContainer>
      <AboutHero />
      <OurStory />
      <Philosophy />
      <Development />
    </PageContainer>
  )
}

export default About