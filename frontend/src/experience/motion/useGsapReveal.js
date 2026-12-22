import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function useGsapReveal(scopeRef, selector = '[data-reveal]') {
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(selector);
      if (!items.length) return;

      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef, selector, reduced]);
}
