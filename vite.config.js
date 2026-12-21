import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import projects from './src/data/projects';
import { LANGS, DEFAULT_LANG, localizePath } from './src/i18n/paths';

// Social networks need an absolute image URL. VITE_SITE_URL wins; on Vercel the
// production domain is available automatically at build time.
const siteUrl = (mode) => {
  const url =
    loadEnv(mode, process.cwd()).VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    '';
  return url.replace(/\/$/, '');
};

// robots.txt and sitemap.xml: every page in every language
const seoFiles = (origin) => ({
  name: 'seo-files',
  generateBundle() {
    const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
    const robots = 'User-agent: *\nDisallow:\n';
    if (!origin) {
      this.warn('VITE_SITE_URL is not set: sitemap.xml was not generated.');
      emit('robots.txt', robots);
      return;
    }
    const pages = ['/', '/proiecte', '/servicii', '/contact', ...projects.map((p) => `/project/${p.slug}`)];
    const link = (hreflang, page, lang) =>
      `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${origin}${localizePath(lang, page)}"/>`;
    const urls = pages.flatMap((page) => {
      const links = LANGS.map((l) => link(l, page, l)).join('') + link('x-default', page, DEFAULT_LANG);
      return LANGS.map((l) => `<url><loc>${origin}${localizePath(l, page)}</loc>${links}</url>`);
    });
    emit(
      'sitemap.xml',
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
    );
    emit('robots.txt', `${robots}\nSitemap: ${origin}/sitemap.xml\n`);
  },
});

export default defineConfig(({ mode }) => ({
  // Pluginul oficial pentru React
  plugins: [
    react(),
    seoFiles(siteUrl(mode)),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl(mode)),
    },
  ],
  // Used for canonical and hreflang links
  define: { __SITE_URL__: JSON.stringify(siteUrl(mode)) },
  // Rulăm pe 3000 ca să păstrăm portul cu care te-ai obișnuit pe local
  server: {
    port: 3000,
    open: true,
  },

}));
