import { useEffect, useRef, useState } from 'react';
import { setupPageAnimations } from './animations/scrollAnimations';
import { useIsMobile } from './hooks/useIsMobile';
import { useReducedMotion } from './hooks/useReducedMotion';

import CustomPencilCursor from './components/CustomPencilCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import TrustStrip from './sections/TrustStrip';
import Courses from './sections/Courses';
import WhyChooseUs from './sections/WhyChooseUs';
import Results from './sections/Results';
import Methodology from './sections/Methodology';
import Faculty from './sections/Faculty';
import Testimonials from './sections/Testimonials';
import CallToAction from './sections/CallToAction';
import EnquiryForm from './components/EnquiryForm';
import Footer from './components/Footer';

export function App() {
  const shellRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isMobile } = useIsMobile();
  const [selectedCourse, setSelectedCourse] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const cleanup = setupPageAnimations(shellRef.current, {
      reducedMotion,
      isMobile
    });
    return cleanup;
  }, [reducedMotion, isMobile]);

  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  };

  const scrollToEnquiry = (courseTitle = '') => {
    if (courseTitle) {
      setSelectedCourse(courseTitle);
    }
    setFocusTrigger((prev) => prev + 1);
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  };

  return (
    <div ref={shellRef} className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <CustomPencilCursor />
      <Navbar onEnquireClick={() => scrollToEnquiry()} />

      <main id="main-content">
        <Hero
          onExploreClick={scrollToCourses}
          onEnquireClick={() => scrollToEnquiry()}
        />
        <TrustStrip />
        <Courses onSelectCourse={(title) => scrollToEnquiry(title)} />
        <WhyChooseUs />
        <Results />
        <Methodology />
        <Faculty />
        <Testimonials />
        <CallToAction onEnquireClick={() => scrollToEnquiry()} />
        <EnquiryForm
          selectedCourse={selectedCourse}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer onSelectCourse={(title) => scrollToEnquiry(title)} />
    </div>
  );
}

export default App;
