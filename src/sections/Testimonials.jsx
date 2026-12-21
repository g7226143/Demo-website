import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';
import './Testimonials.css';

export function Testimonials() {
  const { eyebrow, heading, subtitle, backdropImage, items } = siteData.testimonials;

  return (
    <section id="testimonials" className="section section--primary testimonials-section">
      {/* Subtle architectural photography background veiled into Oxford navy */}
      <div className="testimonials-backdrop" aria-hidden="true">
        <img src={backdropImage} alt="" loading="lazy" decoding="async" />
        <div className="testimonials-backdrop__veil" />
      </div>

      <div className="container testimonials-container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          italicWord="The Ranks."
          subtitle={subtitle}
        />

        <TestimonialCarousel items={items} />
      </div>
    </section>
  );
}

export default Testimonials;
