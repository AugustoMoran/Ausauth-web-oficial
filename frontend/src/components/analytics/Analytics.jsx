import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, trackDemoView } from '../../utils/analytics';

/**
 * SPA route tracking — scripts are injected in index.html at build time
 * when VITE_GA_ID / VITE_META_PIXEL_ID are set in Vercel.
 */
const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    trackPageView(path);

    if (location.pathname.startsWith('/demos/')) {
      const demoId = location.pathname.split('/')[2];
      if (demoId) trackDemoView(demoId, demoId);
    }
  }, [location.pathname, location.search]);

  return null;
};

export default Analytics;
