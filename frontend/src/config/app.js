/**
 * Centralized frontend configuration.
 *
 * All VITE_ environment variables are read here once.
 * Import from this file instead of using import.meta.env directly across components.
 */

const config = {
  apiUrl: import.meta.env.VITE_API_URL || '/api',

  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://www.ausauth.com').replace(/\/$/, ''),

  gaId: import.meta.env.VITE_GA_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  analyticsEnabled: Boolean(
    import.meta.env.VITE_GA_ID || import.meta.env.VITE_META_PIXEL_ID
  ),

  storeName: import.meta.env.VITE_STORE_NAME || 'Ausauth',

  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '5491168393582',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/ausauth.dev/',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || '',
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || '+54 9 11 6839-3582',

  logoUrl: import.meta.env.VITE_LOGO_URL || '/logo3d.png',
  headerLogoUrl: '/logooficial.png',
  footerLogoUrl: '/logooficial.png',
  faviconUrl: '/logooficial.png',
};

export default config;
