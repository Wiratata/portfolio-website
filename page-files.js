import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://wiratata.com';

// GitHub Pages answers 404 for any address without a file, even though the app
// then opens it. After each build this writes a real file per page, with its own
// title, description and address, and a sitemap. Add new routes from App.jsx here.
const pages = [
  { path: 'portfolio', title: 'Work | Wiranata', description: 'Explainers, bumpers, commercials and code projects by Wiranata, a motion designer and front-end developer in Calgary.' },
  { path: 'about', title: 'About | Wiranata', description: 'Wiranata has worked in motion design for more than 10 years, moved from Jakarta to Calgary, and now studies software development.' },
  { path: 'contact', title: 'Contact | Wiranata', description: 'Contact Wiranata about freelance or full-time motion design and front-end work.' },
];

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`page-files: index.html has no match for ${pattern}`);
  return html.replace(pattern, (_, before, after) => before + value + after);
};

export const pageFiles = () => {
  let dist;
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) { dist = join(config.root, config.build.outDir); },
    closeBundle() {
      const home = readFileSync(join(dist, 'index.html'), 'utf8');
      for (const { path, title, description } of pages) {
        let html = swap(home, /(<title>)[^<]*(<\/title>)/, title);
        html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
        html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
        html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description);
        html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, `${site}/${path}`);
        html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, `${site}/${path}`);
        writeFileSync(join(dist, `${path}.html`), html);
      }
      const urls = ['', ...pages.map(({ path }) => path)].map((path) => `  <url><loc>${site}/${path}</loc></url>`);
      writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
    },
  };
};
