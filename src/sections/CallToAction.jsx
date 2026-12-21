import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, siteData } from '../data/siteData';
import MagneticButton from '../components/MagneticButton';
import './CallToAction.css';

export function CallToAction({ onEnquireClick }) {
  const { eyebrow, supportingText, primaryButton, whatsappButton } = siteData.cta;

  return (
    <section className="section section--secondary cta-section" aria-label="Admissions Call to Action">
      <div className="container">
        <div className="cta-editorial-frame">
          <div className="cta-editorial-frame__inner">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="cta-editorial__title">
              Your Next Chapter <em className="text-gold">Starts Here.</em>
            </h2>
            <p className="cta-editorial__subtitle">{supportingText}</p>
          </div>

          <div className="cta-editorial__actions">
            <MagneticButton className="btn--primary" onClick={onEnquireClick}>
              <span>{primaryButton}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn--whatsapp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{whatsappButton}</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
