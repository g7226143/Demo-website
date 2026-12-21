import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import CourseCard from '../components/CourseCard';
import './Courses.css';

export function Courses({ onSelectCourse }) {
  const [jeeCourse, foundationCourse, neetCourse] = siteData.courses;

  return (
    <section id="courses" className="section section--secondary courses-section">
      <div className="container">
        <div className="courses-header-row">
          <SectionHeading
            eyebrow="Academic Tracks"
            title="Choose Your Path to Excellence."
            italicWord="Excellence."
            subtitle="Structured learning architectures built around intellectual depth, speed and diagnostic clarity."
            badge="Editable Demo Programs — Curriculum & Batch Formats Configurable"
          />
          <div className="courses-header-note" aria-hidden="true">
            <span className="courses-header-note__num">03</span>
            <span className="courses-header-note__label">Core Study Disciplines</span>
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

          {/* Editorial Counselling Callout Column */}
          <aside className="courses-slot courses-slot--note js-stagger-item">
            <div className="courses-folio-card">
              <span className="courses-folio-card__kicker">Academic Guidance</span>
              <h3 className="courses-folio-card__title">
                Not sure which batch aligns with your current grade?
              </h3>
              <p className="courses-folio-card__copy">
                Book a diagnostic counselling session with our faculty advisors to evaluate aptitude, school schedule compatibility and target exam timeline.
              </p>
              <button
                type="button"
                className="courses-folio-card__btn"
                onClick={() => onSelectCourse?.('Foundation Program')}
              >
                <span>Schedule Diagnostic Call</span>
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
