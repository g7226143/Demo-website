import { useEffect, useRef, useState } from 'react';
import { initGsap } from '../animations/gsapConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ResultCounter({ value, prefix = '', suffix = '', label, note }) {
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    const { gsap, ScrollTrigger } = initGsap();
    const obj = { current: 0 };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        gsap.to(obj, {
          current: value,
          duration: 1.5,
          ease: 'power3.out',
          onUpdate: () => {
            setDisplayValue(Math.round(obj.current));
          }
        });
      }
    });

    return () => {
      st.kill();
    };
  }, [value, reducedMotion]);

  return (
    <div ref={containerRef} className="result-counter js-stagger-item">
      <div className="result-counter__value">
        {prefix && <span className="result-counter__affix">{prefix}</span>}
        <span>{displayValue.toLocaleString('en-IN')}</span>
        {suffix && <span className="result-counter__affix">{suffix}</span>}
      </div>
      <div className="result-counter__label">{label}</div>
      {note && <div className="result-counter__note">{note}</div>}
    </div>
  );
}

export default ResultCounter;
