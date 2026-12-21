import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import FacultyCard from '../components/FacultyCard';
import './Faculty.css';

export function Faculty() {
  const { eyebrow, heading, subtitle, members } = siteData.faculty;

  return (
    <section id="faculty" className="section section--cream faculty-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          italicWord="Guide You."
          subtitle={subtitle}
          badge="Sample Faculty Profiles — Replace with Verified Educators"
        />

        <div className="faculty-gallery js-stagger-group">
          {members.map((member, idx) => (
            <FacultyCard key={member.id} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faculty;
