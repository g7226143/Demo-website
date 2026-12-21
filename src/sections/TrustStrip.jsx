import { siteData } from '../data/siteData';
import './TrustStrip.css';

export function TrustStrip() {
  return (
    <section
      id="highlights"
      className="section--cream trust-charter"
      aria-label="Academic Charter Highlights"
    >
      <div className="container">
        <div className="trust-charter__grid js-stagger-group">
          {siteData.trustHighlights.map((item) => (
            <article key={item.id} className="trust-charter__item js-stagger-item">
              <div className="trust-charter__index" aria-hidden="true">
                {item.numeral}.
              </div>
              <div className="trust-charter__copy">
                <h2 className="trust-charter__title">{item.title}</h2>
                <p className="trust-charter__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustStrip;
