import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = window.__lenis;

    if (!hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    let timer;

    const scrollToSection = () => {
      const target = document.getElementById(id);
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -96 });
        else target.scrollIntoView({ block: 'start' });
        return;
      }
      if (attempts < 40) {
        attempts += 1;
        timer = window.setTimeout(scrollToSection, 50);
      }
    };

    scrollToSection();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
