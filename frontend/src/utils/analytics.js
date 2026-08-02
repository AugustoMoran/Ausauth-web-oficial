import config from '../config/app';

const isDev = import.meta.env.DEV;

const logDev = (event, params) => {
  if (isDev) console.log('[Analytics]', event, params);
};

const getGaId = () => config.gaId || (typeof window !== 'undefined' ? window.__AUSAUTH_GA_ID__ : '') || '';
const getPixelId = () => config.metaPixelId || (typeof window !== 'undefined' ? window.__AUSAUTH_PIXEL_ID__ : '') || '';

const hasGa = () => getGaId() && typeof window.gtag === 'function';
const hasPixel = () => getPixelId() && typeof window.fbq === 'function';

/**
 * Track a custom event in GA4 and Meta Pixel (when configured).
 */
export const trackEvent = (eventName, params = {}) => {
  logDev(eventName, params);

  if (hasGa()) {
    window.gtag('event', eventName, params);
  }

  if (hasPixel()) {
    switch (eventName) {
      case 'whatsapp_click':
      case 'generate_lead':
      case 'form_submit':
        window.fbq('track', 'Lead', params);
        break;
      case 'view_demo':
        window.fbq('track', 'ViewContent', {
          content_name: params.demo_id,
          content_category: params.rubro,
        });
        break;
      case 'demo_cta_click':
        window.fbq('track', 'Contact', params);
        break;
      default:
        window.fbq('trackCustom', eventName, params);
        break;
    }
  }
};

/**
 * Track SPA page views on route changes.
 */
export const trackPageView = (path, title) => {
  logDev('page_view', { path, title });

  if (hasGa()) {
    window.gtag('config', getGaId(), {
      page_path: path,
      page_title: title || document.title,
    });
  }

  if (hasPixel()) {
    window.fbq('track', 'PageView');
  }
};

export const trackWhatsAppClick = (source, extra = {}) => {
  const payload = { source, method: 'whatsapp', ...extra };
  trackEvent('whatsapp_click', payload);
  trackEvent('generate_lead', payload);
};

export const trackDemoView = (demoId, rubro) => {
  trackEvent('view_demo', { demo_id: demoId, rubro });
};

export const trackDemoCtaClick = (demoId, rubro) => {
  trackEvent('demo_cta_click', { demo_id: demoId, rubro });
};

export const trackFormSubmit = (formName, extra = {}) => {
  trackEvent('form_submit', { form_name: formName, ...extra });
};

/** Fire analytics before navigating to an external WhatsApp link. */
export const handleWhatsAppClick = (source, extra = {}) => (e) => {
  trackWhatsAppClick(source, extra);
  // Allow navigation to proceed
};

export const isWhatsAppUrl = (url) => typeof url === 'string' && url.includes('wa.me');
