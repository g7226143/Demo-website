import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { siteData } from '../data/siteData';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../components/MagneticButton';
import SculptureFallback from '../components/SculptureFallback';
import './Hero.css';

const SculptureScene = lazy(() => import('../three/SculptureScene'));

export function Hero({ onExploreClick, onEnquireClick }) {
  const heroRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const { isMobile, isTablet } = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.04 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleHeroPointerMove = (e) => {
    const el = heroRef.current;
    if (!el || isMobile) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    pointerRef.current.active = true;
  };

  const handleHeroPointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    pointerRef.current.active = false;
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      <div className="hero__ambient-wash" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__content">
          <p className="hero__brand-label js-hero-eyebrow">{siteData.hero.brandLabel}</p>

          <h1 className="hero__title" aria-label={siteData.hero.headline}>
            {siteData.hero.headlineLines.map((line, index) => (
              <span key={index} className="mask-line-wrap">
                <span className="mask-line-inner js-hero-line">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero__subtitle js-hero-subtitle">
            {siteData.hero.supportingText}
          </p>

          <div className="hero__actions">
            <MagneticButton className="btn--primary js-hero-btn" onClick={onEnquireClick}>
              <span>{siteData.hero.primaryCta}</span>
            </MagneticButton>
            <MagneticButton className="btn--secondary js-hero-btn" onClick={onExploreClick}>
              <span>{siteData.hero.secondaryCta}</span>
            </MagneticButton>
          </div>

          <div className="hero__highlights" aria-label="Institute Highlights">
            {siteData.hero.highlights.map((item) => (
              <div key={item.id} className="hero__highlight-item js-hero-highlight">
                <div className="hero__highlight-title">{item.title}</div>
                <div className="hero__highlight-sub">{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual js-hero-visual">
          <Suspense fallback={<SculptureFallback compact={isMobile} />}>
            <SculptureScene
              pointerRef={pointerRef}
              isMobile={isMobile}
              isTablet={isTablet}
              reducedMotion={reducedMotion}
              isInView={isInView}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export default Hero;
