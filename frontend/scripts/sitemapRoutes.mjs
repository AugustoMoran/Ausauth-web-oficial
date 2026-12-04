/**
 * Public routes included in sitemap.xml.
 * Add new public pages here when creating routes.
 */
export const SITEMAP_STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/proyectos', changefreq: 'weekly', priority: 0.9 },
  { path: '/servicios', changefreq: 'monthly', priority: 0.8 },
  { path: '/downloads', changefreq: 'monthly', priority: 0.6 },
  { path: '/nosotros', changefreq: 'monthly', priority: 0.7 },
  { path: '/contact', changefreq: 'monthly', priority: 0.8 },
  { path: '/demos', changefreq: 'weekly', priority: 0.9 },
  { path: '/demos/ecommerce', changefreq: 'weekly', priority: 0.8 },
  { path: '/demos/ecommerce/carrito', changefreq: 'monthly', priority: 0.5 },
  { path: '/demos/ecommerce/checkout', changefreq: 'monthly', priority: 0.5 },
  { path: '/demos/restaurant', changefreq: 'weekly', priority: 0.8 },
  { path: '/demos/realestate', changefreq: 'weekly', priority: 0.8 },
  { path: '/demos/salon', changefreq: 'weekly', priority: 0.8 },
  { path: '/demos/gym', changefreq: 'weekly', priority: 0.8 },
];

export const ROBOTS_DISALLOW = [
  '/admin',
  '/admin/',
  '/perfil',
  '/mis-presupuestos',
  '/login',
  '/registro',
  '/demos/ecommerce/admin',
];
