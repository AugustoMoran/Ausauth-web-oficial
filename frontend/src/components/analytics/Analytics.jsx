import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import config from '../../config/app';
import { trackPageView, trackDemoView } from '../../utils/analytics';

const loadGoogleAnalytics = () => {
  if (!config.gaId || document.getElementById('ga-script')) return;

  const script = document.createElement('script');
  script.id = 'ga-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${config.gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', config.gaId, { send_page_view: false });
};

const loadMetaPixel = () => {
  if (!config.metaPixelId || window.fbq) return;

  const n = window;
  const t = document;
  const s = 'script';
  const id = 'fbq-init';
  let fbq = n.fbq;

  if (!fbq) {
    fbq = n.fbq = function fbqFn() {
      if (fbq.callMethod) {
        fbq.callMethod.apply(fbq, arguments);
      } else {
        fbq.queue.push(arguments);
      }
    };
    if (!n._fbq) n._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
  }

  if (!document.getElementById(id)) {
    const script = t.createElement(s);
    script.id = id;
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    t.head.appendChild(script);
  }

  window.fbq('init', config.metaPixelId);
};

const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (!config.analyticsEnabled) return;
    loadGoogleAnalytics();
    loadMetaPixel();
  }, []);

  useEffect(() => {
    if (!config.analyticsEnabled) return;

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
