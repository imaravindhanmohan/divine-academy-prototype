import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Programs from '@/components/Programs';
import BeltJourney from '@/components/BeltJourney';
import Achievements from '@/components/Achievements';
import Branches from '@/components/Branches';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import InstagramSection from '@/components/InstagramSection';
import CTA from '@/components/CTA';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="bg-ink-900 text-white min-h-screen">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Programs />
        <BeltJourney />
        <Achievements />
        <Branches />
        <Gallery />
        <Testimonials />
        <InstagramSection />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
