import { useEffect, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion';

const getProfile = () => {
  if (typeof window === 'undefined') {
    return { tier: 'low', isMobile: true, dpr: 1, particles: 80, postprocessing: false };
  }

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;
  const weak = cores <= 4 || memory <= 4;

  if (isMobile || weak) {
    return { tier: 'low', isMobile, dpr: 1, particles: isMobile ? 70 : 140, postprocessing: false };
  }

  if (isTablet) {
    return { tier: 'medium', isMobile: false, dpr: 1.25, particles: 260, postprocessing: true };
  }

  return { tier: 'high', isMobile: false, dpr: 1.5, particles: 620, postprocessing: true };
};

export default function useDeviceProfile() {
  const reduced = usePrefersReducedMotion();
  const [profile, setProfile] = useState(getProfile);

  useEffect(() => {
    const onResize = () => setProfile(getProfile());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (reduced) {
    return { ...profile, tier: 'reduced', particles: 0, postprocessing: false, reducedMotion: true };
  }

  return { ...profile, reducedMotion: false };
}
