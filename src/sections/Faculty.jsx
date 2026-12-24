import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import FacultyCard from '../components/FacultyCard';
import './Faculty.css';

export function Faculty() {
  const { eyebrow, heading, subtitle, members } = siteData.faculty;

  return (
    <section id="faculty" className="section section--porcelain faculty-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          subtitle={subtitle}
          badge="Editable Educator Placeholders — Customize with Verified Faculty Profiles"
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
