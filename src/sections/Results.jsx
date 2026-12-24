import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeading from '../components/SectionHeading';
import ResultCounter from '../components/ResultCounter';
import AchievementCard from '../components/AchievementCard';
import './Results.css';

export function Results() {
  const carouselRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, counters, toppers } = siteData.results;

  const scrollCarousel = (direction) => {
    const track = carouselRef.current;
    if (!track) return;
    const cardWidth = track.querySelector('.achievement-card')?.offsetWidth || 320;
    track.scrollBy({
      left: direction * (cardWidth + 24),
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  };

  return (
    <section id="results" className="section section--mist results-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          subtitle={subtitle}
          badge="Sample Placeholders — Replace with Verified Institute Records"
        />

        {/* Editorial Counters Strip */}
        <div className="results-counters-strip js-stagger-group">
          {counters.map((counter) => (
            <ResultCounter key={counter.id} {...counter} />
          ))}
        </div>

        {/* Horizontal Student Achievement Carousel */}
        <div className="topper-carousel-header">
          <div>
            <h3 className="topper-carousel-title">Student Achievement Showcase (Demo)</h3>
            <p className="topper-carousel-subtitle">
              Editable student result placeholders — scroll horizontally or use controls
            </p>
          </div>
          <div className="topper-carousel-controls">
            <button
              type="button"
              className="carousel-icon-btn"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll student results left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-icon-btn"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll student results right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="topper-carousel"
          role="region"
          aria-label="Sample student achievements carousel"
          tabIndex={0}
        >
          {toppers.map((student) => (
            <AchievementCard key={student.id} student={student} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Results;
