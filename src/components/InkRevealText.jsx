import { useState } from 'react';

export function InkRevealText({ children, className = '', variant = 'curve' }) {
  const [drawn, setDrawn] = useState(false);

  const pathD =
    variant === 'double'
      ? 'M 2 7 Q 65 1 130 6 T 256 5 M 14 11 Q 95 7 244 10'
      : 'M 2 8 Q 70 1 145 7 T 256 4';

  return (
    <span
      className={`ink-reveal-target ${drawn ? 'is-drawn' : ''} ${className}`.trim()}
      data-cursor="write"
      onMouseEnter={() => setDrawn(true)}
    >
      {children}
      <svg
        viewBox="0 0 260 14"
        preserveAspectRatio="none"
        className="ink-reveal-svg"
        aria-hidden="true"
      >
        <path d={pathD} className="ink-reveal-path" />
      </svg>
    </span>
  );
}

export default InkRevealText;
