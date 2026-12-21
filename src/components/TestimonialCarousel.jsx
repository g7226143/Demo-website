import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function TestimonialCarousel({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const total = items.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <div
      className="testimonial-carousel"
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="Sample student testimonials"
    >
      <div className="testimonial-viewport">
        <div
          className={`testimonial-track ${reducedMotion ? 'is-instant' : ''}`}
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="testimonial-slide"
              aria-hidden={idx !== activeIndex}
            >
              <div className="testimonial-slide__portrait-wrap">
                <div className="testimonial-slide__portrait">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="testimonial-slide__folio" aria-hidden="true">
                  0{idx + 1} / 0{total}
                </span>
              </div>

              <div className="testimonial-slide__content">
                <span className="testimonial-slide__mark" aria-hidden="true">
                  “
                </span>

                <span className="testimonial-slide__demo-tag">{item.tag}</span>

                <blockquote className="testimonial-slide__quote">
                  {item.quote}
                </blockquote>

                <footer className="testimonial-slide__author">
                  <div className="testimonial-slide__name">{item.studentName}</div>
                  <div className="testimonial-slide__course">{item.course}</div>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="testimonial-controls">
        <div className="testimonial-dots" role="tablist" aria-label="Choose testimonial slide">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View testimonial ${idx + 1} of ${total}`}
              className={`testimonial-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <div className="testimonial-arrows">
          <button
            type="button"
            className="carousel-icon-btn"
            onClick={goPrev}
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            className="carousel-icon-btn"
            onClick={goNext}
            aria-label="Next testimonial"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCarousel;
