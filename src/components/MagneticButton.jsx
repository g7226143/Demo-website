import { useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useIsMobile } from '../hooks/useIsMobile';

export function MagneticButton({
  as = 'button',
  children,
  className = '',
  strength = 0.28,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isTouch, isMobile } = useIsMobile();
  const disabled = reducedMotion || isTouch || isMobile;

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate3d(${(dx * strength).toFixed(2)}px, ${(dy * strength).toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const commonProps = {
    ref,
    className: `btn ${className}`.trim(),
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    ...rest
  };

  if (as === 'a' || href) {
    return (
      <a href={href} target={target} rel={rel} {...commonProps}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} {...commonProps}>
      {children}
    </button>
  );
}

export default MagneticButton;
