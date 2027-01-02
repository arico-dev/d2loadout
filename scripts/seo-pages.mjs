// Genera las páginas estáticas de SEO (hub, actividades y builds) y el
// sitemap a partir del catálogo de js/data.js. Solo se escribe en dist/:
// Vercel publica ese directorio y el servidor local lo usa para estas rutas.
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.d2loadout.site';
const LAST_MOD = new Date().toISOString().slice(0, 10);

export const ACTIVITY_SLUGS = {
  gm_nightfall: 'ocaso-gran-maestro',
  raid: 'incursiones',
  dungeon: 'mazmorras',
  legend_campaign: 'actividad-legendaria-campana',
  vanguard_ops: 'operaciones-vanguardia',
  crucible: 'crisol-pvp',
  gambit: 'gambito'
};

export const BUILD_SLUGS = {
  titan_strand_banner: 'titan-atadura-banner-of-war',
  warlock_solar_cenotaph: 'hechicero-solar-cenotafio-apoyo',
  hunter_void_omni: 'cazador-vacio-omnioculus-invisible',
  warlock_solar_sunbracers: 'hechicero-solar-sunbracers',
  hunter_arc_thunder: 'cazador-arco-thunderlord',
  hunter_void_gyrfalcon: 'cazador-vacio-gyrfalcon',
  titan_solar_loreley: 'titan-solar-loreley',
  warlock_stasis_osmiomancy: 'hechicero-estasis-osmiomancy',
  titan_void_heart: 'titan-vacio-corazon-luz-arbalesta',
  titan_arc_heart: 'titan-arco-corazon-luz-thunderlord',
  hunter_solar_stareater: 'cazador-solar-devoraestrellas',
  pvp_generic_crucible: 'pvp-build-duelo-fiable'
};

// Selección editorial de builds por actividad. Las builds se pueden repetir
// entre actividades porque su contenido es el mismo y se enlaza desde cada una.
const ACTIVITY_BUILDS = {
  gm_nightfall: ['titan_strand_banner', 'warlock_solar_cenotaph', 'warlock_stasis_osmiomancy', 'hunter_void_omni', 'titan_void_heart'],
  raid: ['warlock_stasis_osmiomancy', 'warlock_solar_cenotaph', 'titan_strand_banner', 'hunter_arc_thunder', 'titan_arc_heart'],
  dungeon: ['titan_strand_banner', 'warlock_solar_cenotaph', 'hunter_void_omni', 'titan_solar_loreley', 'hunter_solar_stareater'],
  legend_campaign: ['warlock_solar_sunbracers', 'titan_solar_loreley', 'hunter_void_omni', 'hunter_solar_stareater'],
  vanguard_ops: ['warlock_solar_sunbracers', 'hunter_arc_thunder', 'titan_strand_banner', 'hunter_solar_stareater'],
  crucible: ['pvp_generic_crucible'],
  gambit: ['hunter_arc_thunder', 'warlock_solar_sunbracers', 'titan_solar_loreley', 'titan_strand_banner', 'titan_arc_heart']
};

const ACTIVITY_META = {
  gm_nightfall: {
    name: 'Ocaso Gran Maestro',
    title: 'Builds para Ocaso Gran Maestro — Destiny 2',
    description: 'Builds recomendadas para el Ocaso Gran Maestro de Destiny 2: campeones, supervivencia, loadout completo y enlaces para abrir cada build en D2 Loadout.',
    intro: 'El Ocaso Gran Maestro es la prueba PvE más exigente de Destiny 2: campeones, modificadores severos y reanimaciones limitadas. Estas builds priorizan supervivencia, cobertura de campeones y daño constante para todo el equipo.',
    tips: [
      'Lleva al menos una respuesta para cada campeón presente: Barrera, Sobrecarga e Imparable.',
      'Prioriza resistencia y recuperación; en Gran Maestro un error suele costar la reanimación.',
      'Coordina con tu equipo quién lleva el daño y quién cubre control, curación o escudos.'
    ]
  },
  raid: {
    name: 'Incursiones (raids)',
    title: 'Builds para incursiones (raids) — Destiny 2',
    description: 'Builds para incursiones de Destiny 2: apoyo, DPS y utilidad para mecánicas de raid, con loadout, equipo clave y checklist para DIM.',
    intro: 'Las incursiones de Destiny 2 combinan mecánicas de equipo y fases de daño sostenido. Las builds de esta página buscan apoyo, DPS y utilidad para mecánicas, con variedad de clases y subclases.',
    tips: [
      'Elige una build de apoyo si el equipo ya tiene DPS cubierto; el pozo de radiancia y los debuffs marcan la diferencia.',
      'Revisa qué subclase y armas necesita cada encuentro antes de cargar el loadout.',
      'Guarda una alternativa de daño pesado para las fases de DPS y los escudos elementales.'
    ]
  },
  dungeon: {
    name: 'Mazmorras',
    title: 'Builds para mazmorras — Destiny 2',
    description: 'Builds para mazmorras de Destiny 2: control, supervivencia y daño para jefes y campeones, pensadas para escuadrilla de tres o en solitario.',
    intro: 'Las mazmorras de Destiny 2 se juegan en escuadrillas de tres o en solitario y castigan los errores. Estas builds combinan control, supervivencia y daño para jefes y encuentros con campeones.',
    tips: [
      'Si juegas en solitario, prioriza builds con curación o invisibilidad y no dependas de apoyo externo.',
      'Los campeones de cada mazmorra cambian según la rotación: ajusta las armas antes de entrar.',
      'Deja una solución para limpiar oleadas rápido y otra para el daño sostenido al jefe.'
    ]
  },
  legend_campaign: {
    name: 'Actividad legendaria y campaña',
    title: 'Builds para actividad legendaria y campaña — Destiny 2',
    description: 'Builds para actividades legendarias y campañas de Destiny 2: limpieza de oleadas, supervivencia y opciones cómodas para jugar solo o en equipo.',
    intro: 'Las actividades legendarias y misiones de campaña suben la dificultad y premian la constancia. Estas builds priorizan limpieza de oleadas, supervivencia y opciones cómodas para jugar solo o en equipo.',
    tips: [
      'Elige una build con buena limpieza de oleadas para avanzar rápido por las zonas con muchos enemigos.',
      'Si vas en solitario, suma una fuente de curación o restauración antes que más daño.',
      'Aprovecha las sobrecargas elementales de la rotación para maximizar el daño de tu subclase.'
    ]
  },
  vanguard_ops: {
    name: 'Operaciones de la Vanguardia',
    title: 'Builds para Operaciones de la Vanguardia — Destiny 2',
    description: 'Builds para Operaciones de la Vanguardia de Destiny 2: ad-clear rápido, poco esfuerzo y loadouts listos para las listas de juego PvE.',
    intro: 'Las Operaciones de la Vanguardia son listas de juego PvE ideales para limpiar oleadas y completar recompensas semanales. Estas builds se centran en ad-clear rápido y bajo esfuerzo de ejecución.',
    tips: [
      'Prioriza builds sencillas de ejecutar: en las listas de juego importa mantener el ritmo más que exprimir el DPS.',
      'Un arma con daño en área o una habilidad de granadas te ahorra tiempo en cada sala.',
      'Puedes cambiar a una build más defensiva si el modificador de la semana castiga tu subclase.'
    ]
  },
  crucible: {
    name: 'Crisol (PvP)',
    title: 'Builds para Crisol PvP — Destiny 2',
    description: 'Builds para el Crisol (PvP) de Destiny 2: juego neutral, duelo y prioridades de armas y estadísticas para enfrentamientos consistentes.',
    intro: 'El Crisol de Destiny 2 premia la consistencia, el juego neutral y el conocimiento del mapa. Esta build base de duelo te ayuda a elegir armas y prioridades de estadísticas sin depender de modas pasajeras.',
    tips: [
      'Elige la subclase que mejor domines: en PvP el juego neutral pesa más que una combinación de moda.',
      'Ajusta el arma especial al mapa y al modo (fusión en líneas largas, escopeta en espacios cerrados).',
      'Prioriza recuperación, resiliencia y manejo antes que estadísticas pensadas solo para PvE.'
    ]
  },
  gambit: {
    name: 'Gambito',
    title: 'Builds para Gambito — Destiny 2',
    description: 'Builds para Gambito de Destiny 2: limpieza de oleadas, supervivencia, invasiones y daño para todas las fases del modo.',
    intro: 'Gambito mezcla PvE y PvP: hay que limpiar oleadas, recolectar motas, invadir y defender. Estas builds priorizan ad-clear, supervivencia y daño sólido para las dos facetas del modo.',
    tips: [
      'Lleva una build que limpie oleadas rápido y conserve una respuesta para el primo o los invasores.',
      'Si te toca invadir, prioriza movilidad, supervivencia y un arma con buen tiempo de eliminación.',
      'Coordina la recolección de motas y la banca: no hace falta que todos lleven el mismo rol.'
    ]
  }
};

const FOCUS_LABELS = {
  survivability: 'Supervivencia',
  dps: 'DPS',
  adclear: 'Ad-clear',
  support: 'Soporte',
  balanced: 'Balanceado',
  duel: 'Duelo',
  neutral: 'Juego neutral'
};

const TAG_LABELS = {
  pve: 'PvE', pvp: 'PvP', pvevp: 'PvE/PvP', endgame: 'Endgame', champions: 'Campeones',
  dps: 'DPS', adclear: 'Ad-clear', support: 'Soporte', survivability: 'Supervivencia',
  team: 'Equipo', solo_friendly: 'Solo', density: 'Alta densidad', casual: 'Casual',
  invasion: 'Invasión', duel: 'Duelo', neutral: 'Juego neutral', strand: 'Atadura',
  void: 'Vacío', solar: 'Solar', arc: 'Arco', stasis: 'Estasis', prismatic: 'Prismática',
  match_game: 'Escudos', control: 'Control'
};

const COUNTER_LABELS = {
  anti_barrier: 'Anti-barrera',
  anti_overload: 'Anti-sobrecarga',
  anti_unstoppable: 'Anti-imparable',
  shield_match: 'Escudos'
};

const CLASS_GLYPHS = {
  'Titán': '/assets/classes/titan.png',
  'Cazador': '/assets/classes/hunter.png',
  'Hechicero': '/assets/classes/warlock.png'
};

const SUBCLASS_GLYPHS = {
  Solar: '/assets/subclasses/solar.png',
  Arco: '/assets/subclasses/arc.png',
  'Vacío': '/assets/subclasses/void.png',
  Atadura: '/assets/subclasses/strand.png',
  Estasis: '/assets/subclasses/stasis.png'
};

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function trimDescription(text, max = 158) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:]+$/, '') + '…';
}

function loadData() {
  const dataPath = path.join(ROOT, 'js/data.js');
  const src = fss.readFileSync(dataPath, 'utf8').replace(/^\uFEFF/, '');
  return vm.runInNewContext(
    `${src}\n;({ ACTIVITIES, MODIFIERS, INVENTORY_ITEMS, BUILDS })`,
    Object.create(null),
    { filename: dataPath }
  );
}

function jsonLd(data) {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

function renderHead({ title, description, canonical, ogType = 'website', jsonLdGraph }) {
  const ld = jsonLd({ '@context': 'https://schema.org', '@graph': jsonLdGraph });
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:type" content="${esc(ogType)}" />
  <meta property="og:site_name" content="D2 Loadout" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:image" content="${SITE}/assets/og-card.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="D2 Loadout: entra con la build puesta. Vista previa de una build de Destiny 2 lista para DIM." />
  <meta property="og:locale" content="es_ES" />
  <meta property="og:locale:alternate" content="es_MX" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}/assets/og-card.png" />
  <meta name="theme-color" content="#0c1116" />
  <link rel="manifest" href="/assets/site.webmanifest" />
  <link rel="preload" href="/assets/fonts/rajdhani-700-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/rajdhani-600-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/rajdhani-500-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icon-192.png" />
  <link rel="icon" type="image/png" sizes="512x512" href="/assets/icon-512.png" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <link rel="stylesheet" href="/styles.css" />
  <script type="application/ld+json">
${ld}
  </script>
</head>`;
}

function renderHeader() {
  return `  <header class="topbar">
    <div class="topbar-inner">
      <a class="title-block doc-brand" href="/">
        <img class="brand-mark" src="/assets/icon-512.png" alt="" width="36" height="36" />
        <span class="title-text">
          <span class="kicker">Destiny 2</span>
          <span class="brand-title">D2 Loadout</span>
        </span>
      </a>
      <div class="topbar-right">
        <a class="doc-back" href="/">Inicio</a>
      </div>
    </div>
  </header>`;
}

function renderFooter(currentPath = '') {
  const current = href => (href === currentPath ? ' aria-current="page"' : '');
  return `      <footer class="app-footer landing-footer">
        <span>Proyecto de fans, sin afiliación con Bungie.</span>
        <span>DIM es marca de Destiny Item Manager.</span>
        <nav class="footer-links" aria-label="Enlaces del sitio">
          <a href="/destiny-2"${current('/destiny-2')}>Actividades y builds</a>
          <a href="/faq"${current('/faq')}>FAQ</a>
          <a href="/privacidad"${current('/privacidad')}>Privacidad</a>
          <a href="/terminos"${current('/terminos')}>Términos</a>
          <a href="https://github.com/arico-dev/d2loadout/issues" target="_blank" rel="noopener noreferrer">Reportar un problema</a>
        </nav>
      </footer>`;
}

function breadcrumbLd(items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${items[items.length - 1].url}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function renderBreadcrumb(items) {
  return `      <nav class="doc-breadcrumb" aria-label="Migas de pan">
        ${items.map((item, i) => {
          const last = i === items.length - 1;
          const sep = last ? '' : '\n        <span aria-hidden="true">/</span>\n        ';
          return last
            ? `<span aria-current="page">${esc(item.name)}</span>`
            : `<a href="${esc(item.path)}">${esc(item.name)}</a>${sep}`;
        }).join('')}
      </nav>`;
}

function cta(href, label) {
  return `<a class="landing-cta" href="${esc(href)}">
            <span class="landing-cta-face">
              ${esc(label)}
              <svg class="cta-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5"/></svg>
            </span>
          </a>`;
}

function detailCta(href, label, note) {
  return `<div class="doc-cta">
          <p>${esc(note)}</p>
          ${cta(href, label)}
        </div>`;
}

function classLine(build) {
  const glyph = CLASS_GLYPHS[build.class] ? `<img src="${CLASS_GLYPHS[build.class]}" width="22" height="22" alt="" loading="lazy" decoding="async" />` : '';
  const subGlyph = SUBCLASS_GLYPHS[build.subclass] ? `<img src="${SUBCLASS_GLYPHS[build.subclass]}" width="20" height="20" alt="" loading="lazy" decoding="async" />` : '';
  return `<span class="seo-build-meta"><span class="seo-inline-glyph">${glyph}${esc(build.class)}</span><span class="seo-inline-glyph">${subGlyph}${esc(build.subclass)}</span></span>`;
}

function buildUrl(id) {
  return `${SITE}/destiny-2/builds/${BUILD_SLUGS[id]}`;
}

function activityUrl(id) {
  return `${SITE}/destiny-2/${ACTIVITY_SLUGS[id]}`;
}

function tagList(items) {
  if (!items.length) return '';
  return `<ul class="seo-tags" aria-label="Etiquetas">${items.map(t => `<li class="seo-tag">${esc(t)}</li>`).join('')}</ul>`;
}

function buildCard(build, activityId) {
  const slug = BUILD_SLUGS[build.id];
  const appQuery = new URLSearchParams();
  if (activityId) appQuery.set('activity', activityId);
  appQuery.set('build', build.id);
  return `<article class="seo-card">
            <p class="seo-kicker">${esc(build.class)} · ${esc(build.subclass)}</p>
            <h3><a href="/destiny-2/builds/${slug}">${esc(build.name)}</a></h3>
            <p>${esc(build.why[0])}</p>
            ${tagList(build.focus.map(f => FOCUS_LABELS[f] || f))}
            <p class="seo-card-links">
              <a href="/destiny-2/builds/${slug}">Ver build completa</a>
              <a href="/app?${esc(appQuery.toString())}">Abrir en D2 Loadout</a>
            </p>
          </article>`;
}

function renderModifierList(activity, modifiers) {
  const list = activity.defaultModifiers.map(id => modifiers.find(m => m.id === id)).filter(Boolean);
  if (!list.length) return '<p class="seo-note">Esta actividad no trae modificadores por defecto en D2 Loadout; puedes añadirlos manualmente en la app.</p>';
  return `<ul class="seo-mod-list">${list.map(m => {
    const icon = m.icon ? `<img src="${esc(m.icon.replace(/^\.\//, '/'))}" width="22" height="22" alt="" loading="lazy" decoding="async" />` : '';
    return `<li class="seo-mod">${icon}<span>${esc(m.label.es)}</span></li>`;
  }).join('')}</ul>`;
}

function renderHub(data) {
  const { ACTIVITIES, BUILDS, MODIFIERS } = data;
  const url = `${SITE}/destiny-2`;
  const title = 'Builds de Destiny 2 por actividad — D2 Loadout';
  const description = 'Guías de builds de Destiny 2 por actividad: Ocaso Gran Maestro, incursiones, mazmorras, Vanguardia, Crisol y más, con loadout listo para DIM.';
  const breadcrumbs = [
    { name: 'Inicio', path: '/', url: `${SITE}/` },
    { name: 'Actividades y builds', path: '/destiny-2', url }
  ];
  const activityCards = ACTIVITIES.map(act => {
    const meta = ACTIVITY_META[act.id];
    const slugs = ACTIVITY_SLUGS[act.id];
    const count = (ACTIVITY_BUILDS[act.id] || []).length;
    return `<article class="seo-card">
            <p class="seo-kicker">${act.variants.length} ${act.variants.length === 1 ? 'variante' : 'variantes'} · ${count} ${count === 1 ? 'build' : 'builds'}</p>
            <h3><a href="/destiny-2/${slugs}">${esc(meta.name)}</a></h3>
            <p>${esc(meta.intro)}</p>
            <p class="seo-card-links"><a href="/destiny-2/${slugs}">Ver builds para ${esc(meta.name)}</a></p>
          </article>`;
  }).join('\n          ');
  const buildCards = BUILDS.map(build => {
    const firstAct = ACTIVITIES.find(a => (ACTIVITY_BUILDS[a.id] || []).includes(build.id));
    return buildCard(build, firstAct?.id);
  }).join('\n          ');
  const graph = [
    breadcrumbLd(breadcrumbs),
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'es-ES',
      image: `${SITE}/assets/og-card.png`,
      isPartOf: { '@id': `${SITE}/#website` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Actividades de Destiny 2',
        itemListElement: ACTIVITIES.map((act, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: ACTIVITY_META[act.id].name,
          url: activityUrl(act.id)
        }))
      }
    }
  ];
  const head = renderHead({ title, description, canonical: url, jsonLdGraph: graph });
  const body = `<body class="doc-body">
${renderHeader()}

  <main class="doc-page" id="main">
    <div class="doc-inner">
${renderBreadcrumb(breadcrumbs)}

      <header class="doc-header">
        <p class="landing-kicker">D2 Loadout // Guías de builds</p>
        <h1 class="doc-title">Builds de Destiny 2 por actividad</h1>
        <p class="doc-lead">Guías de builds recomendadas para cada actividad de Destiny 2, con loadout, modificadores habituales y enlaces directos a la app para abrir la build lista para DIM.</p>
      </header>

      <article class="doc-content">
        <div class="seo-actions">
          ${cta('/app', 'Abrir D2 Loadout')}
          <a href="/faq">Preguntas frecuentes</a>
        </div>

        <h2>Actividades</h2>
        <p>Elige la actividad que vas a jugar para ver sus builds recomendadas y los modificadores que conviene tener en cuenta.</p>
        <div class="seo-grid">
          ${activityCards}
        </div>

        <h2>Todas las builds</h2>
        <p>Catálogo de builds de D2 Loadout con loadout completo, equipo clave y contramedidas para campeones.</p>
        <div class="seo-grid">
          ${buildCards}
        </div>

        <h2>Cómo usar estas guías</h2>
        <p>Cada página de actividad reúne las builds que mejor encajan con sus modificadores por defecto. Cada build muestra el loadout, el equipo clave y las actividades donde se recomienda. Si quieres afinar la recomendación según tu inventario real, abre la <a href="/app">app de D2 Loadout</a> y conecta tu cuenta de Bungie en modo lectura.</p>
        <p>Las builds son orientativas y pueden quedar desactualizadas después de cambios de Bungie. Revisa los <a href="/terminos">términos de uso</a> y la <a href="/privacidad">política de privacidad</a>.</p>
      </article>

${renderFooter('/destiny-2')}
    </div>
  </main>
</body>
</html>
`;
  return { path: 'destiny-2.html', html: head + '\n' + body };
}

function renderActivity(data, activity) {
  const { MODIFIERS, BUILDS } = data;
  const meta = ACTIVITY_META[activity.id];
  const slug = ACTIVITY_SLUGS[activity.id];
  const url = `${SITE}/destiny-2/${slug}`;
  const title = `${meta.title} | D2 Loadout`;
  const description = trimDescription(meta.description);
  const pageBuilds = (ACTIVITY_BUILDS[activity.id] || [])
    .map(id => BUILDS.find(b => b.id === id))
    .filter(Boolean);
  const breadcrumbs = [
    { name: 'Inicio', path: '/', url: `${SITE}/` },
    { name: 'Actividades y builds', path: '/destiny-2', url: `${SITE}/destiny-2` },
    { name: meta.name, path: `/destiny-2/${slug}`, url }
  ];
  const variants = activity.variants.map(v => `<li>${esc(typeof v === 'object' ? v.es : v)}</li>`).join('');
  const cards = pageBuilds.map(b => buildCard(b, activity.id)).join('\n          ');
  const graph = [
    breadcrumbLd(breadcrumbs),
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'es-ES',
      image: `${SITE}/assets/og-card.png`,
      isPartOf: { '@id': `${SITE}/#website` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        name: `Builds para ${meta.name}`,
        itemListElement: pageBuilds.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          url: buildUrl(b.id)
        }))
      }
    }
  ];
  const head = renderHead({ title, description, canonical: url, jsonLdGraph: graph });
  const body = `<body class="doc-body">
${renderHeader()}

  <main class="doc-page" id="main">
    <div class="doc-inner">
${renderBreadcrumb(breadcrumbs)}

      <header class="doc-header">
        <p class="landing-kicker">D2 Loadout // Guía de actividad</p>
        <h1 class="doc-title">Builds para ${esc(meta.name)}</h1>
        <p class="doc-lead">${esc(meta.intro)}</p>
      </header>

      <article class="doc-content">
        <div class="seo-actions">
          ${cta(`/app?activity=${encodeURIComponent(activity.id)}`, 'Abrir esta actividad en D2 Loadout')}
          <a href="/destiny-2">Ver todas las actividades</a>
        </div>

        <h2>Builds recomendadas</h2>
        <p>Selección de builds de D2 Loadout para ${esc(meta.name)}. Abre cada build para ver el loadout completo, el equipo clave o probarla directamente en la app.</p>
        <div class="seo-grid">
          ${cards}
        </div>

        <h2>Modificadores habituales</h2>
        <p>Esta es la selección por defecto de D2 Loadout para ${esc(meta.name)}. Puedes cambiarla por la combinación real de tu actividad en la app.</p>
        ${renderModifierList(activity, MODIFIERS)}

        <h2>Claves para armar el equipo</h2>
        <ul>
          ${meta.tips.map(tip => `<li>${esc(tip)}</li>`).join('\n          ')}
        </ul>

        <h2>Variantes incluidas</h2>
        <p>D2 Loadout incluye estas variantes dentro de ${esc(meta.name)}:</p>
        <ul class="seo-variant-list">${variants}</ul>

        ${detailCta(`/app?activity=${encodeURIComponent(activity.id)}`, 'Seleccionar actividad en la app', `¿Listo para elegir tu build para ${meta.name}?`)}
      </article>

${renderFooter()}
    </div>
  </main>
</body>
</html>
`;
  return { path: `destiny-2/${slug}.html`, html: head + '\n' + body };
}

function renderBuild(data, build) {
  const { ACTIVITIES, INVENTORY_ITEMS, BUILDS } = data;
  const slug = BUILD_SLUGS[build.id];
  const url = `${SITE}/destiny-2/builds/${slug}`;
  const title = `${build.name} — Destiny 2 | D2 Loadout`;
  const description = trimDescription(`Build de ${build.class} ${build.subclass} para Destiny 2. ${build.why[0]} Loadout completo, equipo clave y enlace para abrirla en D2 Loadout.`);
  const activities = ACTIVITIES.filter(a => (ACTIVITY_BUILDS[a.id] || []).includes(build.id));
  const firstAct = activities[0];
  const catalog = new Map(INVENTORY_ITEMS.map(item => [item.id, item]));
  const itemName = id => {
    const item = catalog.get(id);
    return item ? item.name.es : id;
  };
  const itemKind = id => {
    const item = catalog.get(id);
    if (!item) return 'Equipo';
    if (item.type === 'exotic') return 'Exótico';
    if (item.type === 'weapon') return 'Arma';
    return 'Armadura';
  };
  const gear = [
    ...(build.required || []).map(id => ({ id, required: true })),
    ...(build.recommended || []).map(id => ({ id, required: false }))
  ];
  const gearHtml = gear.length
    ? `<div class="seo-gear-list">
          ${gear.map(({ id, required }) => `<div class="seo-gear">
            <span class="seo-gear-mark" aria-hidden="true">◆</span>
            <span class="seo-gear-text">
              <span class="seo-gear-name">${esc(itemName(id))}</span>
              <span class="seo-gear-kind">${esc(itemKind(id))} · ${required ? 'Clave' : 'Opcional'}</span>
            </span>
          </div>`).join('\n          ')}
        </div>`
    : '<p class="seo-note">Sin equipo clave obligatorio: la build se adapta al equipamiento que ya tienes.</p>';
  const loadoutRows = (build.loadout || []).map(row => `<li class="seo-loadout-row">
            <span class="seo-loadout-slot">${esc(row.slot)}</span>
            <span class="seo-loadout-item">${esc(row.item)}</span>
          </li>`).join('\n          ');
  const counters = (build.counters || []).map(c => COUNTER_LABELS[c] || c.replace(/_/g, ' '));
  const counterText = counters.length
    ? `La build incluye respuestas para: ${counters.join(', ')}. Si la actividad pide otro campeón, añade un arma o modificador que lo cubra.`
    : 'No depende de contadores de campeones específicos; puedes adaptar las armas y los modificadores al encuentro.';
  const activityLinks = activities.length
    ? `<ul class="seo-chip-links">${activities.map(a => `<li><a href="/destiny-2/${ACTIVITY_SLUGS[a.id]}">${esc(ACTIVITY_META[a.id].name)}</a></li>`).join('')}</ul>`
    : '<p class="seo-note">Puedes usar esta build en cualquier actividad desde la app.</p>';
  const related = BUILDS
    .filter(b => b.id !== build.id)
    .map(b => ({
      build: b,
      score: (b.class === build.class ? 2 : 0) + b.tags.filter(t => build.tags.includes(t)).length + b.focus.filter(f => build.focus.includes(f)).length
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.build);
  const relatedCards = related.map(b => buildCard(b, firstAct?.id)).join('\n          ');
  const breadcrumbs = [
    { name: 'Inicio', path: '/', url: `${SITE}/` },
    { name: 'Actividades y builds', path: '/destiny-2', url: `${SITE}/destiny-2` },
    { name: build.name, path: `/destiny-2/builds/${slug}`, url }
  ];
  const graph = [
    breadcrumbLd(breadcrumbs),
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description,
      inLanguage: 'es-ES',
      image: `${SITE}/assets/og-card.png`,
      isPartOf: { '@id': `${SITE}/#website` },
      author: { '@type': 'Organization', name: 'D2 Loadout', url: `${SITE}/` },
      publisher: { '@id': `${SITE}/#organization` },
      mainEntityOfPage: url,
      about: { '@type': 'Thing', name: 'Destiny 2' }
    }
  ];
  const head = renderHead({ title, description, canonical: url, ogType: 'article', jsonLdGraph: graph });
  const ctaHref = firstAct
    ? `/app?activity=${encodeURIComponent(firstAct.id)}&build=${encodeURIComponent(build.id)}`
    : `/app?build=${encodeURIComponent(build.id)}`;
  const body = `<body class="doc-body">
${renderHeader()}

  <main class="doc-page" id="main">
    <div class="doc-inner">
${renderBreadcrumb(breadcrumbs)}

      <header class="doc-header">
        <p class="landing-kicker">D2 Loadout // Build de Destiny 2</p>
        <h1 class="doc-title">${esc(build.name)}</h1>
        <p class="seo-build-meta-line">${classLine(build)} <span class="seo-author">por ${esc(build.author)}</span></p>
        <p class="doc-lead">${esc(build.why[0])} ${esc(build.why[1] || '')}</p>
      </header>

      <article class="doc-content">
        <div class="seo-actions">
          ${cta(ctaHref, 'Abrir esta build en D2 Loadout')}
          <a href="/destiny-2">Ver actividades y builds</a>
        </div>

        <h2>Por qué funciona</h2>
        <ul>
          ${build.why.map(reason => `<li>${esc(reason)}</li>`).join('\n          ')}
        </ul>

        <h2>Loadout completo</h2>
        <ul class="seo-loadout">
          ${loadoutRows}
        </ul>

        <h2>Equipo clave</h2>
        ${gearHtml}

        <h2>Campeones y contramedidas</h2>
        <p>${esc(counterText)}</p>
        ${tagList((build.tags || []).map(t => TAG_LABELS[t] || t))}

        <h2>Actividades recomendadas</h2>
        ${activityLinks}

        <h2>Otras builds que te pueden servir</h2>
        <div class="seo-grid">
          ${relatedCards}
        </div>

        ${detailCta(ctaHref, 'Probar esta build en la app', '¿Listo para llevar esta build a Destiny 2?')}
      </article>

${renderFooter()}
    </div>
  </main>
</body>
</html>
`;
  return { path: `destiny-2/builds/${slug}.html`, html: head + '\n' + body };
}

function renderSitemap(data) {
  const { ACTIVITIES, BUILDS } = data;
  const alternates = [
    ['es-ES', `${SITE}/?lang=es-es`],
    ['es-MX', `${SITE}/`],
    ['en', `${SITE}/?lang=en`],
    ['x-default', `${SITE}/`]
  ];
  const appAlternates = [
    ['es-ES', `${SITE}/app?lang=es-es`],
    ['es-MX', `${SITE}/app`],
    ['en', `${SITE}/app?lang=en`],
    ['x-default', `${SITE}/app`]
  ];
  const entry = (loc, hreflang = null, lastmod = LAST_MOD) => {
    const links = (hreflang || []).map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}" />`).join('\n');
    return links
      ? `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${links}\n  </url>`
      : `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  };
  const docAlternates = (esPath, enPath) => [
    ['es', `${SITE}${esPath}`],
    ['en', `${SITE}${enPath}`],
    ['x-default', `${SITE}${esPath}`]
  ];
  const urls = [
    entry(`${SITE}/`, alternates),
    entry(`${SITE}/app`, appAlternates),
    entry(`${SITE}/faq`, docAlternates('/faq', '/en/faq')),
    entry(`${SITE}/privacidad`, docAlternates('/privacidad', '/en/privacy')),
    entry(`${SITE}/terminos`, docAlternates('/terminos', '/en/terms')),
    entry(`${SITE}/en/faq`, docAlternates('/faq', '/en/faq')),
    entry(`${SITE}/en/privacy`, docAlternates('/privacidad', '/en/privacy')),
    entry(`${SITE}/en/terms`, docAlternates('/terminos', '/en/terms')),
    entry(`${SITE}/destiny-2`),
    ...ACTIVITIES.map(a => entry(activityUrl(a.id))),
    ...BUILDS.map(b => entry(buildUrl(b.id)))
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export async function generateSeoPages(outDir) {
  const data = loadData();
  const pages = [
    renderHub(data),
    ...data.ACTIVITIES.map(a => renderActivity(data, a)),
    ...data.BUILDS.map(b => renderBuild(data, b))
  ];
  for (const page of pages) {
    const target = path.join(outDir, page.path);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, page.html, 'utf8');
  }
  await fs.writeFile(path.join(outDir, 'sitemap.xml'), renderSitemap(data), 'utf8');
  return { pages: pages.map(p => p.path), sitemap: renderSitemap(data) };
}

// Permite ejecutar el generador de forma aislada si hace falta depurar.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = path.join(ROOT, 'dist');
  const result = await generateSeoPages(out);
  console.log(`SEO pages generated: ${result.pages.length} pages + sitemap.xml`);
}
