import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { SITEMAP_STATIC_ROUTES, ROBOTS_DISALLOW } from './sitemapRoutes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const publicDir = join(root, 'public');

const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.ausauth.com').replace(/\/$/, '');
const API_URL = (process.env.VITE_API_URL || 'https://ecommerce-gestion-trabajo.onrender.com/api').replace(/\/$/, '');

function getEcommerceProductRoutes() {
  try {
    const content = readFileSync(join(root, 'src/demos/data/ecommerce.js'), 'utf8');
    const ids = [...content.matchAll(/\bid:\s*(\d+)/g)].map((m) => Number(m[1]));
    return [...new Set(ids)].map((id) => ({
      path: `/demos/ecommerce/producto/${id}`,
      changefreq: 'monthly',
      priority: 0.6,
    }));
  } catch (err) {
    console.warn('⚠️  Could not read ecommerce product IDs:', err.message);
    return [];
  }
}

async function fetchProjectRoutes() {
  try {
    const res = await fetch(`${API_URL}/projects?limit=200`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.warn(`⚠️  Projects API returned ${res.status}, skipping dynamic project URLs`);
      return [];
    }

    const data = await res.json();
    const projects = data.proyectos || (Array.isArray(data) ? data : data.projects || data.data || []);

    if (!Array.isArray(projects)) return [];

    return projects
      .filter((p) => p && (p._id || p.id))
      .map((p) => ({
        path: `/proyectos/${p._id || p.id}`,
        changefreq: 'monthly',
        priority: 0.7,
      }));
  } catch (err) {
    console.warn('⚠️  Could not fetch projects for sitemap:', err.message);
    return [];
  }
}

function dedupeRoutes(routes) {
  const seen = new Set();
  return routes.filter((route) => {
    if (seen.has(route.path)) return false;
    seen.add(route.path);
    return true;
  });
}

function buildSitemap(routes) {
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = routes
    .map(
      (route) => `
  <url>
    <loc>${SITE_URL}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq || 'monthly'}</changefreq>
    <priority>${route.priority ?? 0.5}</priority>
  </url>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobots() {
  const disallowRules = ROBOTS_DISALLOW.map((path) => `Disallow: ${path}`).join('\n');

  return `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

${disallowRules}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

async function main() {
  const productRoutes = getEcommerceProductRoutes();
  const projectRoutes = await fetchProjectRoutes();
  const routes = dedupeRoutes([
    ...SITEMAP_STATIC_ROUTES,
    ...productRoutes,
    ...projectRoutes,
  ]);

  writeFileSync(join(publicDir, 'sitemap.xml'), buildSitemap(routes), 'utf8');
  writeFileSync(join(publicDir, 'robots.txt'), buildRobots(), 'utf8');

  console.log(`✅ sitemap.xml — ${routes.length} URLs → ${SITE_URL}/sitemap.xml`);
  console.log(`✅ robots.txt → ${SITE_URL}/robots.txt`);
}

main();
