import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackDemoView, trackPageView } from '../../utils/analytics';
import { DEMO_THEMES } from '../../demos/config/demoConfig';

const Analytics = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname, document.title);
    const match = pathname.match(/^\/demos\/([^/]+)/);
    const demoId = match?.[1];
    if (demoId && DEMO_THEMES[demoId]) {
      trackDemoView(demoId, DEMO_THEMES[demoId].rubro);
    }
  }, [pathname]);

  return null;
};

export default Analytics;
