import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { initGsap } from '../animations/gsapConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeading from '../components/SectionHeading';
import ResultCounter from '../components/ResultCounter';
import AchievementCard from '../components/AchievementCard';
import './Results.css';

export function Results() {
  const carouselRef = useRef(null);
  const chartRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, counters, growthTimeline, toppers } = siteData.results;

  useEffect(() => {
    const chartEl = chartRef.current;
    if (!chartEl) return undefined;

    const bars = chartEl.querySelectorAll('.growth-chart__bar-fill');
    if (reducedMotion) {
      bars.forEach((bar) => {
        bar.style.transform = 'scaleY(1)';
      });
      return undefined;
    }

    const { gsap } = initGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bars,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: chartEl,
            start: 'top 84%',
            once: true
          }
        }
      );
    }, chartRef);

    return () => ctx.revert();
  }, [reducedMotion]);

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
    <section id="results" className="section section--primary results-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          italicWord="Forward."
          subtitle={subtitle}
          badge="Demo Sample Metrics & Placeholder Profiles — Replace with Verified Institute Data"
        />

        {/* Editorial Large Animated Statistics Strip */}
        <div className="results-counters-ledger js-stagger-group">
          {counters.map((counter) => (
            <ResultCounter key={counter.id} {...counter} />
          ))}
        </div>

        {/* Cohort Progression Architectural Chart */}
        <div className="results-chart-panel" ref={chartRef}>
          <div className="results-chart-panel__info">
            <span className="results-chart-panel__eyebrow">Sample Progression Index</span>
            <h3 className="results-chart-panel__title">
              Multi-Year Cohort Consistency (Illustrative)
            </h3>
            <p className="results-chart-panel__desc">
              Demonstrates multi-cohort qualifying consistency over five academic cycles. All demo figures live centrally in{' '}
              <code>siteData.js</code> for direct substitution with verified annual outcomes.
            </p>
          </div>

          <div
            className="growth-chart"
            role="img"
            aria-label="Illustrative multi-year academic cohort progression bar chart"
          >
            {growthTimeline.map((item) => (
              <div key={item.year} className="growth-chart__col">
                <div className="growth-chart__bar-track">
                  <div
                    className="growth-chart__bar-fill"
                    style={{ height: `${item.value}%` }}
                  >
                    <span className="growth-chart__bar-val">{item.value}%</span>
                  </div>
                </div>
                <span className="growth-chart__year">{item.year}</span>
                <span className="growth-chart__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Topper / Student Achievement Carousel */}
        <div className="topper-carousel-header">
          <div>
            <h3 className="topper-carousel-title">Honours & Student Spotlights (Demo)</h3>
            <p className="topper-carousel-subtitle">
              Sample student achievement cards — swipe horizontally or use controls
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
