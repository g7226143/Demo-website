import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import InkRevealText from '../components/InkRevealText';
import './WhyChooseUs.css';

export function WhyChooseUs() {
  const { eyebrow, heading, intro, images, pillars } = siteData.whyChooseUs;

  return (
    <section id="about" className="section section--vellum why-section">
      <div className="container">
        <div className="why-top-spread">
          <div className="why-editorial-col">
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              italicWord="Classroom Learning."
              subtitle={intro}
            />

            <p className="why-editorial-aside">
              Built on{' '}
              <InkRevealText variant="double">daily intellectual rigour</InkRevealText>{' '}
              and individual mentorship rather than crowded lecture halls.
            </p>
          </div>

          <div className="why-media-collage">
            <figure className="why-media-frame why-media-frame--primary js-parallax-img" data-speed="-20">
              <img
                src={images.primary.src}
                alt={images.primary.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{images.primary.caption}</figcaption>
            </figure>

            <figure className="why-media-frame why-media-frame--secondary js-parallax-img" data-speed="16">
              <img
                src={images.secondary.src}
                alt={images.secondary.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{images.secondary.caption}</figcaption>
            </figure>
          </div>
        </div>

        {/* Staggered Editorial Manifesto Ledger (No four-icon cards) */}
        <div className="why-ledger js-stagger-group">
          {pillars.map((pillar, idx) => (
            <article
              key={pillar.number}
              className={`why-ledger__item ${idx % 2 === 1 ? 'is-offset' : ''} js-stagger-item`}
            >
              <div className="why-ledger__head">
                <span className="why-ledger__num">{pillar.number}</span>
                <span className="why-ledger__tag">{pillar.tag}</span>
              </div>
              <h3 className="why-ledger__title">{pillar.title}</h3>
              <p className="why-ledger__desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
