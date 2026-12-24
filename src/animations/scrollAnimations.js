import { initGsap } from './gsapConfig';

export function setupPageAnimations(rootEl, { reducedMotion = false, isMobile = false } = {}) {
  if (!rootEl || reducedMotion) {
    return () => {};
  }

  const { gsap, ScrollTrigger } = initGsap();

  const ctx = gsap.context(() => {
    // 1. Ordered Hero Entrance Sequence
    const heroTl = gsap.timeline({
      defaults: { ease: 'power3.out', clearProps: 'transform,opacity' }
    });

    heroTl
      .from('.js-navbar', { y: -12, opacity: 0, duration: 0.42 })
      .from('.js-hero-eyebrow', { y: 8, opacity: 0, duration: 0.34 }, '-=0.22')
      .from(
        '.js-hero-line',
        {
          yPercent: 108,
          opacity: 0,
          duration: 0.56,
          stagger: 0.08
        },
        '-=0.18'
      )
      .from('.js-hero-subtitle', { y: 12, opacity: 0, duration: 0.42 }, '-=0.28')
      .from('.js-hero-btn', { y: 12, opacity: 0, duration: 0.38, stagger: 0.08 }, '-=0.24')
      .from('.js-hero-highlight', { y: 10, opacity: 0, duration: 0.36, stagger: 0.07 }, '-=0.22')
      .from(
        '.js-hero-visual',
        { opacity: 0, scale: 0.94, duration: 0.72, ease: 'power2.out' },
        0.2
      );

    // 2. Section Headings Reveal
    gsap.utils.toArray('.js-section-title').forEach((title) => {
      gsap.from(title, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: title,
          start: 'top 87%',
          once: true
        }
      });
    });

    gsap.utils.toArray('.js-section-subtitle').forEach((sub) => {
      gsap.from(sub, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        delay: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sub,
          start: 'top 88%',
          once: true
        }
      });
    });

    // 3. Staggered Content Groups
    gsap.utils.toArray('.js-stagger-group').forEach((group) => {
      const items = group.querySelectorAll('.js-stagger-item');
      if (!items.length) return;
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
          once: true
        }
      });
    });

    // 4. Subtle Photo Parallax (Desktop & Tablet)
    if (!isMobile) {
      gsap.utils.toArray('.js-parallax-img').forEach((frame) => {
        const speed = Number(frame.getAttribute('data-speed') || -16);
        gsap.to(frame, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        });
      });
    }

    ScrollTrigger.refresh();
  }, rootEl);

  return () => ctx.revert();
}

export default setupPageAnimations;
