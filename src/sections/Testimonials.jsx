import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';
import './Testimonials.css';

export function Testimonials() {
  const { eyebrow, heading, subtitle, items } = siteData.testimonials;

  return (
    <section id="testimonials" className="section section--mist testimonials-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          subtitle={subtitle}
        />

        <TestimonialCarousel items={items} />
      </div>
    </section>
  );
}

export default Testimonials;
