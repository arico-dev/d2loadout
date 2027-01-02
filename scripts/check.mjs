// Verifica localmente el sitio estático: sintaxis, JSON-LD, enlaces internos,
// iconos y sitemap. No requiere red ni credenciales.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
let errors = 0;
const fail = (msg) => { errors++; console.error(`  FAIL ${msg}`); };
const info = (msg) => console.log(`  ok   ${msg}`);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}

// 1) Sintaxis de los JS/MJS de cliente, servidor y scripts
const jsFiles = [
  ...walk(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')),
  ...walk(path.join(ROOT, 'scripts')).filter(f => f.endsWith('.mjs')),
  path.join(ROOT, 'server.mjs'),
  path.join(ROOT, 'api/app.js')
];
for (const f of jsFiles) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { fail(`sintaxis ${path.relative(ROOT, f)}: ${String(e.stderr || e.message).split('\n')[0]}`); }
}
if (!errors) info(`sintaxis JS (${jsFiles.length} archivos)`);

// 2) Construcción del output estático
try {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts/build-static.mjs')], { cwd: ROOT, stdio: 'pipe' });
} catch (e) {
  fail(`build-static: ${String(e.stderr || e.message).split('\n')[0]}`);
}

const htmlFiles = walk(DIST).filter(f => f.endsWith('.html'));
if (!htmlFiles.length) fail('no hay HTML en dist/');

let checkedLinks = 0;
const internalRe = /(?:href|src)="([^"]+)"/g;
const skipPrefixes = ['http://', 'https://', '//', 'mailto:', 'tel:', 'javascript:', 'data:', '#'];
const serverOnly = /^\/(api|oauth|healthz)(\/|$)/;

function resolveInternal(file, rawHref) {
  let href = rawHref.trim();
  if (!href || skipPrefixes.some(p => href.startsWith(p))) return null;
  href = href.split('#')[0].split('?')[0];
  if (!href) return null;
  if (serverOnly.test(href) || href.startsWith('/Platform/') || href.startsWith('/common/')) return null;
  let decoded;
  try { decoded = decodeURIComponent(href); } catch { decoded = href; }
  let candidate;
  if (decoded.startsWith('/')) candidate = path.join(DIST, decoded);
  else candidate = path.resolve(path.dirname(file), decoded);
  if (!candidate.startsWith(DIST)) return { missing: true, href };
  const rel = path.relative(DIST, candidate);
  const tries = [candidate];
  if (rel === '' || rel === '.') tries.push(path.join(DIST, 'index.html'));
  tries.push(candidate + '.html');
  tries.push(path.join(candidate, 'index.html'));
  const found = tries.find(p => { try { return fs.statSync(p).isFile(); } catch { return false; } });
  return found ? { ok: true, file: found } : { missing: true, href };
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relFile = path.relative(ROOT, file);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${relFile}: falta <title>`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (!data['@context'] || !data['@graph']) fail(`${relFile}: JSON-LD sin @context/@graph`);
    } catch (e) { fail(`${relFile}: JSON-LD inválido (${e.message})`); }
  }
  for (const m of html.matchAll(internalRe)) {
    const res = resolveInternal(file, m[1]);
    if (!res) continue;
    checkedLinks++;
    if (res.missing) fail(`${relFile}: enlace o recurso interno roto -> ${m[1]}`);
  }
  if (!/rel="icon" href="\/favicon\.ico"/.test(html)) fail(`${relFile}: falta favicon.ico`);
  if (!/rel="apple-touch-icon"/.test(html)) fail(`${relFile}: falta apple-touch-icon`);
}
if (!errors) info(`HTML (${htmlFiles.length} páginas), JSON-LD y ${checkedLinks} enlaces internos`);

// 3) Sitemap: todas las URLs deben tener su página generada
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) fail('falta dist/sitemap.xml');
else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  if (locs.length < 20) fail(`sitemap con muy pocas URLs (${locs.length})`);
  if (new Set(locs).size !== locs.length) fail('sitemap con URLs duplicadas');
  for (const loc of locs) {
    const pathname = new URL(loc).pathname;
    const res = resolveInternal(sitemapPath, pathname);
    if (!res || res.missing) fail(`sitemap: URL sin página generada -> ${loc}`);
  }
  info(`sitemap (${locs.length} URLs, todas con página en dist/)`);
}

// 4) Archivos clave
for (const f of ['robots.txt', 'favicon.ico', 'assets/site.webmanifest', 'assets/og-card.png', 'assets/icon-512.png']) {
  if (!fs.existsSync(path.join(DIST, f))) fail(`falta dist/${f}`);
}

if (errors) {
  console.error(`\n${errors} error(es) encontrados.`);
  process.exit(1);
}
console.log('\nTodo correcto.');
