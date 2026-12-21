import { useEffect, useState } from 'react';

function detectTouchOnlyDevice() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const coarsePrimary = window.matchMedia('(pointer: coarse)').matches;
  const hasFinePointer = window.matchMedia('(any-pointer: fine)').matches;
  return coarsePrimary && !hasFinePointer;
}

export function useIsMobile(breakpoint = 768) {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isTablet: false, isTouch: false };
    }
    const width = window.innerWidth;
    return {
      isMobile: width <= breakpoint,
      isTablet: width > breakpoint && width <= 1024,
      isTouch: detectTouchOnlyDevice()
    };
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setState({
        isMobile: width <= breakpoint,
        isTablet: width > breakpoint && width <= 1024,
        isTouch: detectTouchOnlyDevice()
      });
    };

    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [breakpoint]);

  return state;
}

export default useIsMobile;
