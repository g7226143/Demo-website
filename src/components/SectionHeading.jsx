export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  badge
}) {
  return (
    <header className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="section-title js-section-title">{title}</h2>
      {subtitle && <p className="section-subtitle js-section-subtitle">{subtitle}</p>}
      {badge && (
        <div style={{ marginTop: '1rem' }}>
          <span className="demo-disclaimer-pill">{badge}</span>
        </div>
      )}
    </header>
  );
}

export default SectionHeading;
