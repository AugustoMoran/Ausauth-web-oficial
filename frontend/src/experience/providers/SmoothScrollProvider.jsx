import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }) {
  const reduced = usePrefersReducedMotion();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (reduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const ticker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      window.__lenis = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [reduced]);

  useEffect(() => {
    const lenis = window.__lenis;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -96 });
        else target.scrollIntoView({ block: 'start' });
      }
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => window.clearTimeout(refresh);
  }, [pathname, hash]);

  return children;
}
