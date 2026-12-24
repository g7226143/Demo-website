import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import CourseCard from '../components/CourseCard';
import './Courses.css';

export function Courses({ onSelectCourse }) {
  const [jeeCourse, foundationCourse, neetCourse] = siteData.courses;

  return (
    <section id="courses" className="section section--mist courses-section">
      <div className="container">
        <div className="courses-header-row">
          <SectionHeading
            eyebrow="Programs"
            title="Find the right path for your ambition."
            subtitle="Structured curricula designed for conceptual depth, guided practice, and measured examination confidence."
            badge="Editable Demo Programs — Curricula & Batch Formats Configurable"
          />
          <div className="courses-header-meta" aria-hidden="true">
            <span className="courses-header-meta__num">03</span>
            <span className="courses-header-meta__label">Academic Tracks</span>
          </div>
        </div>

        <div className="courses-editorial-grid js-stagger-group">
          {jeeCourse && (
            <div className="courses-slot courses-slot--feature">
              <CourseCard
                course={jeeCourse}
                variant="feature"
                onSelectCourse={onSelectCourse}
              />
            </div>
          )}

          {foundationCourse && (
            <div className="courses-slot courses-slot--tall">
              <CourseCard
                course={foundationCourse}
                variant="tall"
                onSelectCourse={onSelectCourse}
              />
            </div>
          )}

          {neetCourse && (
            <div className="courses-slot courses-slot--spread">
              <CourseCard
                course={neetCourse}
                variant="spread"
                onSelectCourse={onSelectCourse}
              />
            </div>
          )}

          <aside className="courses-slot courses-slot--note js-stagger-item">
            <div className="courses-guidance-card">
              <div>
                <span className="courses-guidance-card__kicker">Academic Guidance</span>
                <h3 className="courses-guidance-card__title">
                  Unsure which track matches your current grade?
                </h3>
                <p className="courses-guidance-card__copy">
                  Schedule a diagnostic session with our faculty advisors to align batch pace, school schedule, and exam goals.
                </p>
              </div>
              <button
                type="button"
                className="courses-guidance-card__btn"
                onClick={() => onSelectCourse?.('Foundation Program')}
              >
                <span>Book a Diagnostic Session</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Courses;
