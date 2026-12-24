import { CheckCircle2, Compass, Layers, UserCheck } from 'lucide-react';
import { siteData } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import './WhyChooseUs.css';

const PRINCIPLE_ICONS = {
  Compass,
  UserCheck,
  Layers,
  CheckCircle2
};

export function WhyChooseUs() {
  const { eyebrow, heading, intro, images, principles } = siteData.whyAarohan;

  return (
    <section id="about" className="section section--porcelain why-section">
      <div className="container">
        <div className="why-layout">
          <div className="why-media-col">
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              subtitle={intro}
            />

            <div className="why-media-collage">
              <figure className="why-media-frame why-media-frame--primary js-parallax-img" data-speed="-18">
                <img
                  src={images.primary.src}
                  alt={images.primary.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{images.primary.caption}</figcaption>
              </figure>

              <figure className="why-media-frame why-media-frame--secondary js-parallax-img" data-speed="14">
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

          <div className="why-principles-col js-stagger-group">
            {principles.map((item) => {
              const Icon = PRINCIPLE_ICONS[item.icon] || Compass;
              return (
                <article key={item.number} className="why-principle js-stagger-item">
                  <div className="why-principle__aside">
                    <span className="why-principle__num">{item.number}</span>
                    <span className="why-principle__icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="why-principle__body">
                    <h3 className="why-principle__title">{item.title}</h3>
                    <p className="why-principle__desc">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
