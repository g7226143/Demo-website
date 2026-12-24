import { useEffect, useRef } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CLICKABLE_SELECTOR =
  'a, button, input, select, textarea, [role="button"], [role="tab"], [data-cursor-interactive="true"]';
const WRITING_SELECTOR = 'h1, h2, h3, h4, p, blockquote';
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
    const trailPoints = [];
    const TRAIL_MAX_AGE = 200; // subtle ephemeral drafting trail

    const syncCursorClasses = (target) => {
      if (!target || typeof target.closest !== 'function') {
        cursorEl.classList.remove('is-clickable', 'is-writing', 'is-card');
        return;
      }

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
        trailPoints.push({ x: targetX, y: targetY, time: now });
        if (trailPoints.length > 24) trailPoints.shift();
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

      currentX += (targetX - currentX) * 0.65;
      currentY += (targetY - currentY) * 0.65;

      if (visible) {
        cursorEl.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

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
            ctx.lineWidth = Math.max(0.45, ageRatio * 1.35);
            ctx.strokeStyle = `rgba(98, 103, 117, ${(ageRatio * 0.24).toFixed(3)})`;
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
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Graphite point anchored at (0.5, 0.5) */}
          <path d="M0.5 0.5 L5.0 2.2 L2.2 5.0 Z" fill="#17181D" stroke="#FFFFFF" strokeWidth="0.6" strokeLinejoin="round" />
          {/* Natural pale wood cone */}
          <path d="M2.2 5.0 L5.0 2.2 L7.8 5.0 L5.0 7.8 Z" fill="#EADAC8" stroke="#17181D" strokeWidth="0.65" strokeLinejoin="round" />
          {/* Porcelain & charcoal split hexagonal barrel */}
          <path d="M5.0 7.8 L6.4 6.4 L18.9 18.9 L17.5 20.3 Z" fill="#FFFFFF" stroke="#17181D" strokeWidth="0.65" strokeLinejoin="round" />
          <path d="M6.4 6.4 L7.8 5.0 L20.3 17.5 L18.9 18.9 Z" fill="#2A2D38" stroke="#17181D" strokeWidth="0.65" strokeLinejoin="round" />
          {/* Soft periwinkle-lavender collar ferrule */}
          <path d="M17.5 20.3 L20.3 17.5 L22.1 19.3 L19.3 22.1 Z" fill="#A9B8EC" stroke="#17181D" strokeWidth="0.65" strokeLinejoin="round" />
          {/* Soft lavender eraser cap */}
          <path d="M19.3 22.1 L22.1 19.3 L23.9 21.1 C24.6 21.8 24.6 22.9 23.9 23.6 L23.6 23.9 C22.9 24.6 21.8 24.6 21.1 23.9 Z" fill="#C7B9F2" stroke="#17181D" strokeWidth="0.65" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
}

export default CustomPencilCursor;
