import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function injectAnalyticsPlugin(env) {
  return {
    name: 'inject-analytics',
    transformIndexHtml(html) {
      const gaId = env.VITE_GA_ID?.trim();
      const pixelId = env.VITE_META_PIXEL_ID?.trim();
      let tags = '';

      if (gaId) {
        tags += `
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaId}', { send_page_view: false });
      window.__AUSAUTH_GA_ID__ = '${gaId}';
    </script>`;
      }

      if (pixelId) {
        tags += `
    <!-- Meta Pixel Code -->
    <script>
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${pixelId}');
      fbq('track', 'PageView');
      window.__AUSAUTH_PIXEL_ID__ = '${pixelId}';
    </script>
    <noscript><img height="1" width="1" style="display:none"
      src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->`;
      }

      return html.replace('<!-- ANALYTICS_INJECT -->', tags || '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = env.VITE_API_URL || 'http://localhost:5001/api';

  return {
    plugins: [react(), injectAnalyticsPlugin(env)],
    define: {
      'process.env.VITE_API_URL': JSON.stringify(API_URL),
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:5001',
          changeOrigin: true,
          secure: false,
          cookieDomainRewrite: 'localhost',
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            redux: ['@reduxjs/toolkit', 'react-redux'],
          },
        },
      },
    },
  };
});
