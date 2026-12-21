import { Award } from 'lucide-react';

export function AchievementCard({ student }) {
  return (
    <article className="achievement-card" data-cursor-interactive="true">
      <div className="achievement-card__gold-rule" aria-hidden="true" />
      <div className="achievement-card__media">
        <img
          src={student.image}
          alt={student.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <div className="achievement-card__media-fade" aria-hidden="true" />
        <span className="achievement-card__exam">
          <Award size={12} aria-hidden="true" />
          <span>{student.exam}</span>
        </span>
      </div>

      <div className="achievement-card__body">
        <h4 className="achievement-card__name">{student.name}</h4>
        <p className="achievement-card__achievement">{student.achievement}</p>
        <p className="achievement-card__quote">“{student.quote}”</p>
      </div>
    </article>
  );
}

export default AchievementCard;
