import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function initGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({
      nullTargetWarn: false
    });
    ScrollTrigger.config({
      ignoreMobileResize: true
    });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export default initGsap;
