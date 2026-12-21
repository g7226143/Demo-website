import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../components/MagneticButton';
import InkRevealText from '../components/InkRevealText';
import TrophyFallback from '../components/TrophyFallback';
import './Hero.css';

const TrophyScene = lazy(() => import('../three/TrophyScene'));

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
      {/* Subtle Studio Architectural Grounding (no grid lines, no glowing orbs, no rings) */}
      <div className="hero__studio-backdrop" aria-hidden="true">
        <div className="hero__horizon-line" />
      </div>

      {/* Integrated 3D Trophy & Medals Installation */}
      <div className="hero__stage-layer js-hero-visual">
        <Suspense fallback={<TrophyFallback compact={isMobile} />}>
          <TrophyScene
            pointerRef={pointerRef}
            isMobile={isMobile}
            isTablet={isTablet}
            reducedMotion={reducedMotion}
            isInView={isInView}
          />
        </Suspense>
      </div>

      <div className="container hero__container">
        <div className="hero__editorial">
          <div className="hero__admissions-wrap js-hero-eyebrow">
            <span className="hero__admissions-rule" aria-hidden="true" />
            <span className="hero__admissions-label">{siteData.hero.admissionsLabel}</span>
          </div>

          <h1 className="hero__title" aria-label={siteData.hero.headline}>
            <span className="mask-line-wrap">
              <span className="mask-line-inner js-hero-line">
                <span className="hero__weight-strong">Excellence</span>{' '}
                <span className="hero__weight-light">Is</span>
              </span>
            </span>
            <span className="mask-line-wrap">
              <span className="mask-line-inner js-hero-line">
                <span className="hero__weight-light">Not An</span>{' '}
                <InkRevealText variant="curve" className="hero__accent-word">
                  Accident.
                </InkRevealText>
              </span>
            </span>
          </h1>

          <p className="hero__subtitle js-hero-subtitle">
            {siteData.hero.supportingText}
          </p>

          <div className="hero__actions js-hero-actions">
            <MagneticButton className="btn--primary" onClick={onExploreClick}>
              <span>{siteData.hero.primaryCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton className="btn--secondary" onClick={onEnquireClick}>
              <span>{siteData.hero.secondaryCta}</span>
            </MagneticButton>
          </div>

          <div className="hero__folio-meta js-hero-meta">
            <div className="hero__folio-col">
              <span className="hero__folio-kicker">01 · Tracks</span>
              <span className="hero__folio-val">Foundation, JEE & NEET</span>
            </div>
            <div className="hero__folio-rule" aria-hidden="true" />
            <div className="hero__folio-col">
              <span className="hero__folio-kicker">02 · Mentorship</span>
              <span className="hero__folio-val">Concept-First Pedagogy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Plate Caption & Scroll Cue */}
      <div className="hero__bottom-bar">
        <div className="container hero__bottom-inner">
          <span className="hero__plate-note">{siteData.hero.plateCaption}</span>

          <a
            href="#highlights"
            className="hero__scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore Charter</span>
            <ChevronDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
