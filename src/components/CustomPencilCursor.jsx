import { useEffect, useRef } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CLICKABLE_SELECTOR =
  'a, button, input, select, textarea, [role="button"], [role="tab"], [data-cursor-interactive="true"]';
const WRITING_SELECTOR =
  'h1, h2, h3, h4, p, blockquote, [data-cursor="write"], .ink-reveal-target';
const CARD_SELECTOR = '.course-card';

export function CustomPencilCursor() {
  const cursorRef = useRef(null);
  const trailCanvasRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isMobile, isTouch } = useIsMobile();

  const disabled = reducedMotion || isTouch || isMobile;

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      document.documentElement.classList.remove('has-pencil-cursor');
      return undefined;
    }

    const finePointer = window.matchMedia?.('(pointer: fine)').matches ?? true;
    if (!finePointer) {
      document.documentElement.classList.remove('has-pencil-cursor');
      return undefined;
    }

    const cursorEl = cursorRef.current;
    const canvas = trailCanvasRef.current;
    if (!cursorEl || !canvas) return undefined;

    document.documentElement.classList.add('has-pencil-cursor');

    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId = null;
    let isLightSurface = false;
    const trailPoints = [];
    const TRAIL_MAX_AGE = 210; // ms — subtle, crisp drafting trail

    const syncCursorClasses = (target) => {
      if (!target || typeof target.closest !== 'function') {
        cursorEl.classList.remove('is-clickable', 'is-writing', 'is-card');
        isLightSurface = false;
        return;
      }

      isLightSurface = Boolean(target.closest('.section--cream, .section--vellum'));

      const onCard = Boolean(target.closest(CARD_SELECTOR));
      const onClickable = Boolean(target.closest(CLICKABLE_SELECTOR));
      const onWriting = !onClickable && Boolean(target.closest(WRITING_SELECTOR));

      cursorEl.classList.toggle('is-card', onCard);
      cursorEl.classList.toggle('is-clickable', onClickable);
      cursorEl.classList.toggle('is-writing', onWriting);
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') {
        visible = false;
        cursorEl.style.opacity = '0';
        document.documentElement.classList.remove('has-pencil-cursor');
        return;
      }
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      document.documentElement.classList.add('has-pencil-cursor');

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        cursorEl.style.opacity = '1';
      }

      const now = performance.now();
      const last = trailPoints[trailPoints.length - 1];
      const dist = last ? Math.hypot(targetX - last.x, targetY - last.y) : 99;
      if (dist > 2.5) {
        trailPoints.push({
          x: targetX,
          y: targetY,
          time: now,
          light: isLightSurface
        });
        if (trailPoints.length > 26) trailPoints.shift();
      }

      syncCursorClasses(e.target);
      scheduleTick();
    };

    const handlePointerDown = () => {
      cursorEl.classList.add('is-pressed');
    };

    const handlePointerUp = () => {
      cursorEl.classList.remove('is-pressed');
    };

    const handlePointerLeave = () => {
      visible = false;
      cursorEl.style.opacity = '0';
      cursorEl.classList.remove('is-clickable', 'is-writing', 'is-card', 'is-pressed');
    };

    const tick = () => {
      rafId = null;
      const now = performance.now();

      // Tight, responsive lerp so pencil tip stays accurately aligned for clicking
      currentX += (targetX - currentX) * 0.62;
      currentY += (targetY - currentY) * 0.62;

      if (visible) {
        cursorEl.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

      // Prune old trail points and draw subtle hairline stroke
      while (trailPoints.length > 0 && now - trailPoints[0].time > TRAIL_MAX_AGE) {
        trailPoints.shift();
      }

      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (trailPoints.length > 1) {
          for (let i = 1; i < trailPoints.length; i += 1) {
            const p0 = trailPoints[i - 1];
            const p1 = trailPoints[i];
            const ageRatio = 1 - (now - p1.time) / TRAIL_MAX_AGE;
            if (ageRatio <= 0) continue;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineCap = 'round';
            ctx.lineWidth = Math.max(0.5, ageRatio * 1.45);
            ctx.strokeStyle = p1.light
              ? `rgba(16, 27, 53, ${(ageRatio * 0.24).toFixed(3)})`
              : `rgba(255, 176, 46, ${(ageRatio * 0.34).toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      const delta = Math.hypot(targetX - currentX, targetY - currentY);
      if (trailPoints.length > 0 || (visible && delta > 0.25)) {
        scheduleTick();
      }
    };

    cursorEl.style.opacity = '0';
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      document.documentElement.classList.remove('has-pencil-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <canvas ref={trailCanvasRef} className="pencil-trail-canvas" aria-hidden="true" />
      <div ref={cursorRef} className="pencil-cursor" aria-hidden="true">
        <span className="pencil-cursor__reticle" />
        <svg
          className="pencil-cursor__graphic"
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Graphite tip precisely anchored at (0.5, 0.5) */}
          <path d="M0.5 0.5 L5.4 2.4 L2.4 5.4 Z" fill="#101B35" stroke="#F2EFE7" strokeWidth="0.6" strokeLinejoin="round" />
          {/* Warm Cedar Wood Cone */}
          <path d="M2.4 5.4 L5.4 2.4 L8.6 5.6 L5.6 8.6 Z" fill="#E6C38E" stroke="#101B35" strokeWidth="0.65" strokeLinejoin="round" />
          {/* Hexagonal Oxford Navy Barrel (2 facets for crisp visibility on dark & cream) */}
          <path d="M5.6 8.6 L7.1 7.1 L20.4 20.4 L18.9 21.9 Z" fill="#253F70" stroke="#F2EFE7" strokeWidth="0.5" strokeLinejoin="round" />
          <path d="M7.1 7.1 L8.6 5.6 L21.9 18.9 L20.4 20.4 Z" fill="#132245" stroke="#F2EFE7" strokeWidth="0.5" strokeLinejoin="round" />
          {/* Brushed Gold Ferrule Band */}
          <path d="M18.9 21.9 L21.9 18.9 L23.8 20.8 L20.8 23.8 Z" fill="#FFB02E" stroke="#101B35" strokeWidth="0.6" strokeLinejoin="round" />
          {/* Warm Cream / Terracotta Eraser Cap */}
          <path d="M20.8 23.8 L23.8 20.8 L25.7 22.7 C26.4 23.4 26.4 24.5 25.7 25.2 L25.2 25.7 C24.5 26.4 23.4 26.4 22.7 25.7 Z" fill="#E8D8C3" stroke="#101B35" strokeWidth="0.65" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
}

export default CustomPencilCursor;
