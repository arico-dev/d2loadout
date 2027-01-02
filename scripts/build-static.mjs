// Genera el directorio estático que Vercel publica en el CDN.
// Solo se copian archivos públicos: el código del servidor, configs y schema
// quedan fuera del output y no pueden servirse como estáticos.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateSeoPages } from './seo-pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });

for (const file of ['index.html', 'app.html', 'faq.html', 'privacidad.html', 'terminos.html', 'styles.css', 'favicon.ico', 'robots.txt']) {
  await fs.copyFile(path.join(root, file), path.join(out, file));
}
for (const dir of ['assets', 'js', 'en']) {
  await fs.cp(path.join(root, dir), path.join(out, dir), { recursive: true });
}

const seo = await generateSeoPages(out);
console.log(`Static output built in dist/ (${seo.pages.length} SEO pages + sitemap.xml)`);
