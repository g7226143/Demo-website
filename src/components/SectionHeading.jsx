export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  italicWord,
  subtitle,
  align = 'left',
  badge
}) {
  const renderTitle = () => {
    if (italicWord && title.includes(italicWord)) {
      const parts = title.split(italicWord);
      return (
        <>
          {parts[0]}
          <em className="text-gold">{italicWord}</em>
          {parts.slice(1).join(italicWord)}
        </>
      );
    }
    if (accentWord && title.includes(accentWord)) {
      const parts = title.split(accentWord);
      return (
        <>
          {parts[0]}
          <span className="text-gold">{accentWord}</span>
          {parts.slice(1).join(accentWord)}
        </>
      );
    }
    return title;
  };

  return (
    <header className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="section-title js-section-title">{renderTitle()}</h2>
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
