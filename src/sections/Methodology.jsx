import { useEffect, useRef, useState } from 'react';
import { ClipboardCheck, Lightbulb, PenTool, RotateCcw, TrendingUp } from 'lucide-react';
import { siteData } from '../data/siteData';
import { initGsap } from '../animations/gsapConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeading from '../components/SectionHeading';
import InkRevealText from '../components/InkRevealText';
import './Methodology.css';

const STAGE_ICONS = {
  Lightbulb,
  PenTool,
  ClipboardCheck,
  TrendingUp
};

const DERIVATION_FOLIOS = [
  {
    label: '01 · Concept Learning',
    title: 'Electrostatic Potential & Field Gradient',
    equation: 'E = -∇V  ⇒  ∫ E · dr = -ΔV',
    subNote:
      'Grasp why field vectors trace steepest potential drop before attempting multi-charge problems.'
  },
  {
    label: '02 · Practice',
    title: 'Definite Integral & Geometric Area',
    equation: '∫ₐᵇ f(x) dx = F(b) - F(a)',
    subNote:
      'Graded daily sheets connect geometric symmetry directly with rapid algebraic integration.'
  },
  {
    label: '03 · Assessment',
    title: 'Rotational Dynamics & Conservation',
    equation: 'τ_ext = dL / dt   |   I₁ω₁ = I₂ω₂',
    subNote:
      'Timed cumulative examinations build calm law recognition under genuine paper pressure.'
  },
  {
    label: '04 · Improvement',
    title: 'Accuracy & Score Optimization Index',
    equation: 'ΔRank ∝ (Accuracy × Attempt) / ErrorRate',
    subNote:
      'Diagnostic error journals isolate conceptual gaps from preventable negative markings.'
  }
];

export function Methodology() {
  const sectionRef = useRef(null);
  const lineFillRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [drawVersion, setDrawVersion] = useState(0);
  const reducedMotion = useReducedMotion();
  const { eyebrow, heading, subtitle, stages } = siteData.methodology;

  useEffect(() => {
    const section = sectionRef.current;
    const fill = lineFillRef.current;
    if (!section || !fill) return undefined;

    if (reducedMotion) {
      fill.style.transform = 'scaleY(1)';
      return undefined;
    }

    const { gsap, ScrollTrigger } = initGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.methodology-timeline',
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.45
          }
        }
      );

      const stageEls = gsap.utils.toArray('.methodology-stage');
      stageEls.forEach((stageEl, idx) => {
        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top 62%',
          end: 'bottom 45%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx)
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentFolio = DERIVATION_FOLIOS[activeStage] || DERIVATION_FOLIOS[0];

  return (
    <section id="methodology" ref={sectionRef} className="section section--secondary methodology-section">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          italicWord="Precision."
          subtitle={subtitle}
        />

        <div className="methodology-layout">
          {/* Scroll-Animated Four-Stage Timeline */}
          <div className="methodology-timeline">
            <div className="methodology-timeline__track" aria-hidden="true">
              <div ref={lineFillRef} className="methodology-timeline__fill" />
            </div>

            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.icon] || Lightbulb;
              const isActive = idx === activeStage;
              return (
                <article
                  key={stage.step}
                  className={`methodology-stage ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveStage(idx);
                    setDrawVersion((v) => v + 1);
                  }}
                >
                  <div className="methodology-stage__node" aria-hidden="true">
                    <Icon size={16} strokeWidth={1.8} />
                  </div>

                  <div className="methodology-stage__card">
                    <div className="methodology-stage__top">
                      <span className="methodology-stage__step">Stage {stage.step}</span>
                      <span className="methodology-stage__tag">{stage.formulaTag}</span>
                    </div>
                    <h3 className="methodology-stage__title">{stage.title}</h3>
                    <p className="methodology-stage__desc">{stage.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Handwritten Formula & Derivation Folio */}
          <aside className="derivation-panel" aria-label="Interactive Academic Formula Folio">
            <div className="derivation-frame">
              <div className="derivation-header">
                <div>
                  <span className="derivation-badge">{currentFolio.label}</span>
                  <h3 className="derivation-title">{currentFolio.title}</h3>
                </div>
                <button
                  type="button"
                  className="derivation-replay"
                  onClick={() => setDrawVersion((v) => v + 1)}
                  title="Replay handwritten derivation stroke"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Replay Ink</span>
                </button>
              </div>

              <div className="derivation-surface">
                <svg
                  key={`${activeStage}-${drawVersion}`}
                  viewBox="0 0 420 155"
                  className={`derivation-svg ${reducedMotion ? 'is-reduced' : ''}`}
                  role="img"
                  aria-label={`Derivation curve for ${currentFolio.title}`}
                >
                  {/* Subtle Ruled Study Lines */}
                  <line x1="20" y1="36" x2="400" y2="36" stroke="rgba(242,239,231,0.05)" strokeWidth="1" />
                  <line x1="20" y1="74" x2="400" y2="74" stroke="rgba(242,239,231,0.05)" strokeWidth="1" />
                  <line x1="20" y1="112" x2="400" y2="112" stroke="rgba(242,239,231,0.05)" strokeWidth="1" />

                  {/* Coordinate sketch & handwritten curve */}
                  <path
                    d="M 30 124 L 146 124 M 44 134 L 44 26"
                    stroke="rgba(242, 239, 231, 0.36)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    className="ink-stroke ink-stroke--1"
                  />
                  <path
                    d="M 52 110 Q 82 32 138 56"
                    fill="none"
                    stroke="#FFB02E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="ink-stroke ink-stroke--2"
                  />
                  <path
                    d="M 68 124 L 68 78 M 116 124 L 116 50"
                    stroke="rgba(92, 195, 209, 0.55)"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                    className="ink-stroke ink-stroke--3"
                  />
                  <circle cx="92" cy="64" r="3.4" fill="#5CC3D1" className="ink-dot" />

                  <rect
                    x="174"
                    y="28"
                    width="220"
                    height="96"
                    rx="3"
                    fill="rgba(16, 27, 53, 0.5)"
                    stroke="rgba(242, 239, 231, 0.14)"
                    strokeWidth="1"
                    className="ink-stroke ink-stroke--2"
                  />
                  <text x="284" y="68" textAnchor="middle" className="ink-eq-main">
                    {currentFolio.equation}
                  </text>
                  <text x="284" y="102" textAnchor="middle" className="ink-eq-caption">
                    Principle → Derivation → Execution
                  </text>
                </svg>

                <div className="derivation-interactive-line">
                  <span className="derivation-interactive-hint">Trace formula with pencil:</span>{' '}
                  <InkRevealText variant="double" className="derivation-interactive-eq">
                    {currentFolio.equation}
                  </InkRevealText>
                </div>
              </div>

              <p className="derivation-note">{currentFolio.subNote}</p>

              <div className="derivation-tabs" role="tablist" aria-label="Select methodology stage">
                {stages.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeStage}
                    className={`derivation-tab ${idx === activeStage ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveStage(idx);
                      setDrawVersion((v) => v + 1);
                    }}
                  >
                    {s.step}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Methodology;
