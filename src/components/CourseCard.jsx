import { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CourseCard.css';

export function CourseCard({ course, variant = 'standard', onSelectCourse }) {
  const cardRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const { isMobile, isTouch } = useIsMobile();
  const reducedMotion = useReducedMotion();
  const disableTilt = isMobile || isTouch || reducedMotion;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || disableTilt) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 6.5;
    const rotateX = (0.5 - py) * 6.5;

    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      className={`course-card course-card--${variant} js-stagger-item ${expanded ? 'is-expanded' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-interactive="true"
    >
      <div className="course-card__spotlight" aria-hidden="true" />

      <div className="course-card__media">
        <img
          src={course.image}
          alt={course.imageAlt}
          loading="lazy"
          decoding="async"
          className="course-card__image"
        />
        <div className="course-card__media-overlay" aria-hidden="true" />
        <span className="course-card__index" aria-hidden="true">
          TRACK {course.trackNumber}
        </span>
      </div>

      <div className="course-card__body">
        <span className="course-card__badge">{course.badge}</span>
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__desc">{course.shortDescription}</p>

        <div className="course-card__subjects" aria-label="Included subjects">
          {course.subjects.map((subject) => (
            <span key={subject} className="course-card__subject-pill">
              {subject}
            </span>
          ))}
        </div>

        <div className={`course-card__drawer ${expanded ? 'is-open' : ''}`}>
          <div className="course-card__drawer-inner">
            <p className="course-card__schedule">{course.schedulePlaceholder}</p>
            <ul className="course-card__highlights">
              {course.highlights.map((item) => (
                <li key={item}>
                  <Check size={14} className="text-gold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="course-card__enquire-link"
              onClick={() => onSelectCourse?.(course.title)}
            >
              <span>Enquire for {course.title}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="course-card__footer">
          <button
            type="button"
            className="course-card__cta"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'Collapse Syllabus' : 'View Curriculum Details'}</span>
            {expanded ? (
              <ChevronDown size={15} className="course-card__cta-chevron is-rotated" aria-hidden="true" />
            ) : (
              <ArrowRight size={15} className="course-card__cta-arrow" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
