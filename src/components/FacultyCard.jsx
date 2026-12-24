export function FacultyCard({ member, index = 0 }) {
  return (
    <article
      className={`faculty-portrait faculty-portrait--${index} js-stagger-item`}
      data-cursor-interactive="true"
    >
      <div className="faculty-portrait__frame">
        <img
          src={member.image}
          alt={member.imageAlt}
          loading="lazy"
          decoding="async"
          className="faculty-portrait__img"
        />
      </div>

      <div className="faculty-portrait__body">
        <div className="faculty-portrait__subject">{member.subject}</div>
        <h3 className="faculty-portrait__name">{member.name}</h3>
        <p className="faculty-portrait__qual">{member.qualification}</p>
        <p className="faculty-portrait__bio">{member.bio}</p>
      </div>
    </article>
  );
}

export default FacultyCard;
