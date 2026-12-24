import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, siteData } from '../data/siteData';
import MagneticButton from '../components/MagneticButton';
import './CallToAction.css';

export function CallToAction({ onEnquireClick }) {
  const { eyebrow, heading, supportingText, primaryButton, whatsappButton } = siteData.cta;

  return (
    <section className="section section--porcelain cta-section" aria-label="Admissions Call to Action">
      <div className="container">
        <div className="cta-porcelain-card">
          <div className="cta-porcelain-card__wash" aria-hidden="true" />

          <div className="cta-porcelain-card__content">
            <p className="section-eyebrow" style={{ justifyContent: 'center' }}>{eyebrow}</p>
            <h2 className="cta-porcelain-card__title">{heading}</h2>
            <p className="cta-porcelain-card__subtitle">{supportingText}</p>

            <div className="cta-porcelain-card__actions">
              <MagneticButton className="btn--primary" onClick={onEnquireClick}>
                <span>{primaryButton}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn--secondary"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{whatsappButton}</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
