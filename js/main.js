(() => {
  const $ = (id) => document.getElementById(id);
  const appEl = $('app');
  const activitySearch = $('activitySearch');
  const activitySelect = $('activitySelect');
  const activitySelectMini = $('activitySelectMini');
  const variantSelect = $('variantSelect');
  const modifiersEl = $('modifiers');
  const modAddDetails = $('modAddDetails');
  const modAddSummary = $('modAddSummary');
  const modSearchInput = $('modSearch');
  const modOptionsEl = $('modOptions');
  const inventoryEl = $('inventory');
  const recommendationsEl = $('recommendations');
  const resetBtn = $('resetBtn');
  const resetModsBtn = $('resetModsBtn');
  const styleSelect = $('styleSelect');
  const classSelect = $('classSelect');
  const subclassSelect = $('subclassSelect');
  const contextPill = $('contextPill');
  const viewTabs = Array.from(document.querySelectorAll('[data-view]'));
  const langFlags = Array.from(document.querySelectorAll('[data-lang]'));
  const loginBtn = $('loginBtn');
  const logoutBtn = $('logoutBtn');
  const userChip = $('userChip');
  const userName = $('userName');
  const authStatus = $('authStatus');
  const importBtn = $('importBtn');
  const importProgress = $('importProgress');
  const inventoryMeta = $('inventoryMeta');
  const inventoryHelp = $('inventoryHelp');
  const inventoryTools = $('inventoryTools');
  const inventorySearch = $('inventorySearch');
  const inventoryFilters = $('inventoryFilters');
  const inventorySummary = $('inventorySummary');
  // Admin: publicar builds
  const adminOpenBtn = $('adminOpenBtn');
  const adminModal = $('adminModal');
  const adminCloseBtn = $('adminCloseBtn');
  const adminLogin = $('adminLogin');
  const adminPanel = $('adminPanel');
  const adminGateText = $('adminGateText');
  const adminGateHint = $('adminGateHint');
  const adminConnectBtn = $('adminConnectBtn');
  const adminRetryBtn = $('adminRetryBtn');
  const adminLoginStatus = $('adminLoginStatus');
  const adminLogoutBtn = $('adminLogoutBtn');
  const adminBuildForm = $('adminBuildForm');
  const abName = $('abName');
  const abAuthor = $('abAuthor');
  const abClass = $('abClass');
  const abSubclass = $('abSubclass');
  const abFocusChecks = $('abFocusChecks');
  const abTagsChecks = $('abTagsChecks');
  const abCountersChecks = $('abCountersChecks');
  const abRequiredSearch = $('abRequiredSearch');
  const abRequiredResults = $('abRequiredResults');
  const abRequiredSelected = $('abRequiredSelected');
  const abRecommendedSearch = $('abRecommendedSearch');
  const abRecommendedResults = $('abRecommendedResults');
  const abRecommendedSelected = $('abRecommendedSelected');
  const abLoadoutRows = $('abLoadoutRows');
  const abAddRow = $('abAddRow');
  const abWhy = $('abWhy');
  const abVideo = $('abVideo');
  const abSetName = $('abSetName');
  const abSetPieces = $('abSetPieces');
  const abSetText = $('abSetText');
  const abSubmit = $('abSubmit');
  const abCancelEdit = $('abCancelEdit');
  const abStatus = $('abStatus');
  const abList = $('abList');

  const STORAGE_KEY = 'd2-build-advisor-mvp-v2';

  // Config que anuncia el servidor (credenciales OAuth/API key en entorno) y estado de admin.
  let SERVER_CONFIG = { oauth: false, apiKey: false };
  let adminAuthorized = false;
  let adminGateReason = 'reauth';
  let manifestAutoTried = false;
  let authToastTimer = null;
  let importSlowTimer = null;
  const MAX_INV_ROWS = 200;
  // Tipos de ítem de Destiny que sirven para builds: 2 = armadura, 3 = arma.
  // Materiales, consumibles, naves, fantasmas, etc. se excluyen del inventario.
  const GEAR_ITEM_TYPES = new Set([2, 3]);

  const UI = {
    es: {
      any: 'Cualquiera', all: 'Todo',
      noResults: 'No hay recomendaciones para esta selección.',
      savedEmpty: 'No tienes builds guardadas. Marca "Me gusta" en una build para guardarla aquí.',
      noBuildsFor: (f) => `No hay builds para ${f} con esta selección. Prueba con "Cualquiera".`,
      updated: 'Actualizado',
      recommended: 'Recomendadas', savedTab: 'Guardadas', popularTab: 'Populares',
      contextMods: (n) => `${n} modificador(es)`,
      noSpecial: 'No hay requisitos especiales para esta actividad. Lista para usar.',
      missingKey: 'Falta clave:', optional: 'Opcional:',
      youLack: '(te falta)', savedByYou: 'Guardada por ti', saved: 'Guardada', save: 'Guardar',
      copied: 'Enlace copiado ✓', copy: 'Copiar enlace', watchVideo: 'Ver showcase', opensNewTab: 'se abre en pestaña nueva',
      copyDim: 'Para DIM', copyDimTitle: 'Copia un enlace de DIM para importar esta build en DIM (pegar en DIM → Importar loadout)', copiedDim: 'Build copiada para DIM — pégala en DIM (Importar loadout) y a jugar ✓',
      landingKicker: 'Destiny 2 // Briefing de asalto',
      landingTitle1: 'Entra con', landingTitle2: 'la build', landingTitle3: 'puesta.',
      landingLead: 'Elige la actividad y sus modificadores. Build Advisor te dice qué build llevar, qué te falta según tu inventario y te deja el loadout listo para importar en DIM.',
      landingCta: 'Elige tu actividad', landingHow: 'Cómo funciona',
      landingTrust: 'Sin cuenta para empezar · Inventario opcional y de solo lectura',
      landingConnect: 'Conectar con Bungie',
      step1Title: 'Elige', step1Body: 'Ocaso Gran Maestro, raid, mazmorra o Crisol. Campeones y modificadores ya vienen cargados.',
      step2Title: 'Comprueba', step2Body: 'Conecta tu inventario de Bungie (solo lectura) y mira qué tienes y qué te falta.',
      step3Title: 'Copia', step3Body: 'Un clic y el loadout queda listo para DIM, con ítems, notas y enlace para tu equipo.',
      handoffText: 'El advisor está aquí abajo. Sin cuenta, sin instalar nada.', handoffCta: 'Abrir el advisor',
      pvTag: 'Vista previa', pvActivity: 'Ocaso Gran Maestro', pvMods: '6 modificadores',
      pvStatus: 'Recomendada', pvTitle: 'Titán Atadura · Banner of War', pvMeta: 'Titán · Atadura',
      pvLoadoutLabel: 'Equipo clave', pvItem1: 'Síntoceps', pvItemSlot1: 'Exótico', pvItem2: 'Terminadeseos', pvItemSlot2: 'Arma',
      pvChecklistLabel: 'Checklist', pvCheck1: 'Tienes Síntoceps', pvCheck2: 'Falta Terminadeseos', pvCheck3: 'Cubre anti-barrera e imparable',
      pvDim: 'Listo para DIM', pvCopy: 'Copiar a DIM',
      pvCaption: 'Vista previa de una build recomendada para Ocaso Gran Maestro: Titán Atadura, Banner of War, con Síntoceps y Terminadeseos. La checklist marca el equipo que tienes y el que te falta.',
      pageTitle: 'Destiny 2 Build Advisor — builds listas para DIM',
      metaDescription: 'Elige actividad y modificadores en Destiny 2: build recomendada, checklist contra tu inventario de Bungie (solo lectura) y loadout listo para importar en DIM.',
      ogTitle: 'Destiny 2 Build Advisor — Entra con la build puesta',
      ogDescription: 'Elige actividad y modificadores: build recomendada, checklist contra tu inventario y loadout listo para importar en DIM.',
      ogImageAlt: 'Build Advisor: entra con la build puesta. Vista previa de una build de Destiny 2 lista para DIM.',
      twitterDescription: 'Build recomendada por actividad y modificadores, checklist contra tu inventario y loadout listo para DIM.',
      footerNote: 'Proyecto de fans, sin afiliación con Bungie.', footerDim: 'DIM es marca de Destiny Item Manager.', footerIssues: 'Reportar un problema',
      setBonusWord: 'Set bonus', piecesWord: 'piezas',
      copyTitle: 'Copia un enlace para compartir esta build por DM',
      shareUnavailable: 'No se pudo copiar. Enlace:',
      sharedBuild: 'Build compartida', backToRecommended: 'Ver recomendaciones',
      why: 'Por qué', loadout: 'Loadout sugerido', checklist: 'Checklist rápida',
      also: 'También te puede servir',
      plan: (n) => `Plan para ${n}:`,
      noActivity: 'No hay actividades que coincidan con la búsqueda.',
      invNone: 'No hay ítems importados todavía.',
      invImport: 'Pulsa "Importar inventario" para cargar tus armas, exóticos y armaduras desde Bungie.',
      invImportBtn: 'Importar inventario',
      invTypeNone: 'No hay ítems de ese tipo en tu inventario.',
      invNoMatch: (q) => `No hay resultados para “${q}”.`,
      invNoMatchHint: 'Prueba otro nombre (ej. Wish-Ender, Arbalest) o cambia el filtro.',
      invShowing: (shown, total) => `Mostrando ${shown} de ${total} ítems.`,
      invRefine: 'Refina la búsqueda para ver más.',
      invSelected: (n) => `· ${n} seleccionados para las builds.`,
      filterAll: 'Todo', filterWeapons: 'Armas', filterExotics: 'Exóticos', filterArmor: 'Armadura',
      metaBungie: 'Bungie', metaMarked: (n) => `${n} marcados`,
      metaConnected: (n) => `Conectado · ${n} ítems`,
      metaOptional: 'Opcional',
      connectBungie: 'Conectar con Bungie',
      login: 'Iniciar sesión', logout: 'Cerrar sesión',
      apiNoKey: 'Sin conexión con Bungie. Mostrando el catálogo.',
      apiKeySaved: 'API key guardada. Cargando manifest…',
      apiKeyMissing: 'Pega tu API key de Bungie para cargar el manifest.',
      apiKeyMissingOauth: 'Pega tu API key de Bungie antes de conectar con OAuth.',
      apiLoaded: (n) => `Manifest cargado (${n} modificadores disponibles para añadir).`,
      apiRemoved: 'API key borrada. Mostrando el catálogo.',
      modsAdd: 'Añadir modificador…',
      modsSearch: 'Buscar modificador…',
      modsNoMore: 'No hay más modificadores para añadir.',
      modsRefine: 'Refina la búsqueda para ver más.',
      modsRemove: 'Quitar',
      modGroupChampions: 'Campeones',
      modGroupSurvivability: 'Supervivencia',
      modGroupThreat: 'Amenazas',
      modGroupSurge: 'Sobrecargas',
      modGroupOther: 'Otros',
      apiCouldNotLoad: (m) => `No se pudo cargar el manifest: ${m}`,
      oauthNoSession: 'Sin conectar. Conecta tu cuenta de Bungie para importar el inventario.',
      oauthServerReady: 'OAuth configurado en el servidor. Pulsa "Conectar con Bungie" para iniciar sesión.',
      oauthNeedId: 'Escribe tu OAuth client_id (el número de tu app en Bungie.net) y pulsa Conectar.',
      oauthMissingId: 'Falta el OAuth client_id. Escríbelo antes de conectar.',
      oauthStarting: 'Abriendo autorización de Bungie…',
      oauthStartFail: (m) => `No se pudo iniciar OAuth: ${m}`,
      oauthExpired: (name) => `Sesión caducada (${name}). Vuelve a conectar (el cliente público no renueva la sesión).`,
      oauthReady: (name) => `Conectado como ${name}. Puedes pulsar "Importar inventario".`,
      oauthRevoked: (name) => `Bungie revocó la autorización (${name}). El token en este navegador ya no sirve: pulsa "Conectar con Bungie" y autoriza de nuevo.`,
      oauthNotConnected: 'No estás conectado. Pulsa "Conectar con Bungie" primero.',
      importing: 'Importando perfil e inventario desde Bungie…',
      importingSlow: 'Puede tardar la primera importación…',
      oauthOk: (name, n) => `Inventario importado (${name}): ${n} ítems. Se usó para marcar tu inventario.`,
      oauthFail: (m) => `No se pudo importar: ${m}`,
      disconnected: 'Desconectado de Bungie. Se borró el inventario importado de este navegador.',
      httpBlocked: 'OAuth no funciona desde un archivo local (file://). Abre la app en https://127.0.0.1:8787/ (con node server.mjs y acepta el aviso de certificado local).',
      useHttps: 'Estás abriendo la app en HTTP. Para OAuth abre https://127.0.0.1:8787/ (el servidor ya usa HTTPS con certificado local).',
      httpsBlocked: (url) => `Estás en HTTPS (${url}), pero este servidor no es el local. Abre la app en https://127.0.0.1:8787/ para que OAuth funcione.`,
      loadingManifest: 'Cargando modificadores reales desde Bungie…',
      noMods: 'No hay modificadores para esta actividad.',
      mods: 'Modificadores',
      real: 'Datos reales (Bungie)',
      example: 'Catálogo',
      unknown: 'Desconocido',
      and: 'y',
      youLackLabel: '(te falta)',
      goodFor: 'Lista para asaltar', partial: 'Requiere ajustes', notIdeal: 'Poco afín',
      ready: 'Lista para usar',
      noReqs: 'Sin requisitos marcados: equipamiento flexible.',
      marksOwned: 'Marca en "Tu inventario" lo que tengas para afinar la recomendación.',
      loadoutReady: 'Loadout listo: tienes lo clave marcado.',
      modCoverageAll: (n) => `Cubre los ${n} modificadores activos de la selección.`,
      modCoverageSome: (ok, total, miss) => `Cubre ${ok}/${total} modificadores activos, pero falta: ${miss}.`,
      activityFit: (tags) => `Encaja con la actividad (${tags}).`,
      noDirectCounter: (mods) => `No hay contador directo para: ${mods}.`,
      focusFit: (style) => `Alineada con la prioridad "${style}".`,
      focusNo: (style) => `No es la más enfocada en "${style}".`,
      usesSubclass: (s) => `Usa la subclase ${s}.`,
      usesOtherSubclass: (s, wanted) => `Usa ${s}, no ${wanted}.`,
      coversCounters: (c) => `Cubre: ${c}.`,
      needsCounters: (c) => `Le faltan respuestas para: ${c}.`,
      hasAllRequired: 'Tienes todo el equipamiento clave.',
      hasSomeRequired: (have, total, miss) => `Tienes ${have}/${total} piezas clave (${miss} faltan).`,
      missingRequired: (miss) => `No tienes el equipamiento clave: ${miss}.`,
      hasRecommended: (items) => `También tienes opcionales útiles: ${items}.`,
      genericGood: 'Build general útil como base para esta actividad.',
      base: 'base',
      likes: 'Me gusta',
      like: 'Me gusta',
      dislike: 'Quitar me gusta',
      forLabel: 'para',
      classWord: 'Clase',
      subclassWord: 'Subclase',
      unknownSource: 'Origen desconocido',
      showing: (shown, total) => `Mostrando ${shown} de ${total} resultados. Refina la búsqueda para ver más.`,
      selectedForBuilds: (n) => `${n} seleccionados para las builds`,
      needed: 'Faltan', useful: 'Útil',
      adminBtn: 'Admin',
      adminTitle: 'Panel de admin',
      adminClose: 'Cerrar',
      adminGateReauth: 'Conecta tu cuenta de Bungie con una cuenta autorizada para administrar builds.',
      adminGateForbidden: 'Esta cuenta de Bungie no tiene permiso de administrador.',
      adminGateError: 'No se pudo comprobar la sesión de admin. Inténtalo de nuevo.',
      adminGateHint: 'El acceso de admin depende de la lista de cuentas de Bungie autorizadas en el servidor (ADMIN_MEMBERSHIP_IDS o .cache/admins.json).',
      adminConnect: 'Iniciar sesión',
      adminRetry: 'Reintentar',
      adminChecking: 'Comprobando sesión de admin…',
      adminSession: 'Sesión de admin activa',
      adminLogout: 'Salir',
      adminFormNew: 'Publicar build',
      adminFormEdit: 'Editar build',
      adminName: 'Nombre de la build *',
      adminAuthor: 'Autor',
      adminAuthorPlaceholder: 'Tu nombre o clan (opcional)',
      adminClass: 'Clase',
      adminSubclass: 'Subclase',
      adminFocus: 'Enfoque',
      adminTags: 'Actividades / etiquetas',
      adminCounters: 'Campeones / contadores',
      adminRequired: 'Equipo clave (requisitos)',
      adminRecommended: 'Equipo recomendado (opcional)',
      adminRequiredHint: 'Busca por nombre y añade ítems del catálogo completo. Se usa para la checklist y “Te falta”.',
      adminItemSearchPlaceholder: 'Buscar exótico, arma o armadura…',
      adminSetNamePlaceholder: 'Nombre del conjunto de armadura',
      adminRecommendedHint: 'Opcional: ítems que mejoran la build.',
      adminLoadout: 'Loadout',
      adminAddRow: '+ Añadir fila',
      adminRemoveRow: 'Quitar fila', adminRemoveItem: 'Quitar ítem',
      adminSlot: 'Slot',
      adminItem: 'Ítem o indicación',
      adminItemPlaceholder: 'Ej. Síntoceps',
      adminWhy: 'Por qué funciona (una razón por línea)',
      adminVideo: 'Video de YouTube (opcional)', adminVideoPlaceholder: 'https://www.youtube.com/watch?v=...',
      adminSetName: 'Set bonus (nombre)', adminSetPieces: 'Piezas para el bonus', adminSetText: 'Qué da el set bonus', adminSetTextPlaceholder: 'Descripción breve del bonus',
      adminWhyPlaceholder: 'Ej. Gran supervivencia sostenida en contenido difícil.',
      adminPublish: 'Publicar build',
      adminSave: 'Guardar cambios',
      adminCancelEdit: 'Cancelar edición',
      adminSaving: 'Guardando…',
      adminSaved: 'Build publicada.',
      adminUpdated: 'Cambios guardados.',
      adminDeleted: 'Build eliminada.',
      adminDeleteConfirm: (name) => `¿Eliminar la build “${name}”?`,
      adminListTitle: 'Builds publicadas por admin',
      adminListEmpty: 'Todavía no has publicado builds.',
      adminEdit: 'Editar',
      adminDelete: 'Borrar',
      adminErrName: 'Escribe un nombre para la build (mínimo 3 caracteres).',
      adminErrLoadout: 'Añade al menos una fila con texto al loadout.',
      adminErrAuth: 'La sesión de admin caducó. Vuelve a conectar tu cuenta de Bungie.',
      adminErrSave: (m) => `No se pudo guardar: ${m}`,
      adminErrDelete: (m) => `No se pudo eliminar: ${m}`,
      adminFormEditTitle: 'Editando build',
    },
    en: {
      any: 'Any', all: 'All',
      noResults: 'No recommendations for this selection.',
      savedEmpty: 'You have no saved builds. Click "Like" on a build to save it here.',
      noBuildsFor: (f) => `No builds for ${f} with this selection. Try "Any".`,
      updated: 'Updated',
      recommended: 'Recommended', savedTab: 'Saved', popularTab: 'Popular',
      contextMods: (n) => `${n} modifier(s)`,
      noSpecial: 'No special requirements for this activity. Ready to go.',
      missingKey: 'Missing key:', optional: 'Optional:',
      youLack: '(missing)', savedByYou: 'Saved by you', saved: 'Saved', save: 'Save',
      copied: 'Link copied ✓', copy: 'Copy link', watchVideo: 'Watch showcase', opensNewTab: 'opens in a new tab',
      copyDim: 'For DIM', copyDimTitle: 'Copy a DIM link to import this build in DIM (paste in DIM → Import loadout)', copiedDim: 'Build copied for DIM — paste it in DIM (Import loadout) and jump in ✓',
      landingKicker: 'Destiny 2 // Mission briefing',
      landingTitle1: 'Walk in with', landingTitle2: 'the build', landingTitle3: 'ready.',
      landingLead: 'Pick your activity and modifiers. Build Advisor tells you what to run, what you\'re missing from your real inventory, and hands you a loadout ready to import into DIM.',
      landingCta: 'Pick your activity', landingHow: 'How it works',
      landingTrust: 'No account to start · Optional read-only inventory',
      landingConnect: 'Connect with Bungie',
      step1Title: 'Pick', step1Body: 'Grandmaster Nightfall, raid, dungeon or Crucible. Champions and modifiers come preloaded.',
      step2Title: 'Check', step2Body: 'Connect your Bungie inventory (read-only) and see what you own and what you\'re missing.',
      step3Title: 'Copy', step3Body: 'One click sets the loadout up for DIM, with items, notes and a link for your fireteam.',
      handoffText: 'The advisor is right below. No account, nothing to install.', handoffCta: 'Open the advisor',
      pvTag: 'Preview', pvActivity: 'Grandmaster Nightfall', pvMods: '6 modifiers',
      pvStatus: 'Recommended', pvTitle: 'Strand Titan · Banner of War', pvMeta: 'Titan · Strand',
      pvLoadoutLabel: 'Key gear', pvItem1: 'Synthoceps', pvItemSlot1: 'Exotic', pvItem2: 'Wish-Ender', pvItemSlot2: 'Weapon',
      pvChecklistLabel: 'Checklist', pvCheck1: 'You have Synthoceps', pvCheck2: 'Missing: Wish-Ender', pvCheck3: 'Covers anti-barrier & unstoppable',
      pvDim: 'DIM-ready', pvCopy: 'Copy to DIM',
      pvCaption: 'Preview of a recommended build for Grandmaster Nightfall: Strand Titan, Banner of War, with Synthoceps and Wish-Ender. The checklist shows gear you have and gear you are missing.',
      pageTitle: 'Destiny 2 Build Advisor — builds ready for DIM',
      metaDescription: 'Pick an activity and modifiers in Destiny 2: recommended build, checklist against your Bungie inventory (read-only) and a loadout ready to import into DIM.',
      ogTitle: 'Destiny 2 Build Advisor — Walk in with the build ready',
      ogDescription: 'Pick an activity and modifiers: recommended build, checklist against your inventory and a loadout ready to import into DIM.',
      ogImageAlt: 'Build Advisor: walk in with the build ready. Preview of a Destiny 2 build ready for DIM.',
      twitterDescription: 'Recommended build per activity and modifiers, checklist against your inventory and a loadout ready for DIM.',
      footerNote: 'Fan project, not affiliated with Bungie.', footerDim: 'DIM is a trademark of Destiny Item Manager.', footerIssues: 'Report an issue',
      setBonusWord: 'Set bonus', piecesWord: 'pieces',
      copyTitle: 'Copy a link to share this build in a DM',
      shareUnavailable: 'Could not copy. Link:',
      sharedBuild: 'Shared build', backToRecommended: 'View recommendations',
      why: 'Why', loadout: 'Suggested loadout', checklist: 'Quick checklist',
      also: 'You may also like',
      plan: (n) => `Plan for ${n}:`,
      noActivity: 'No activities match your search.',
      invNone: 'No items imported yet.',
      invImport: 'Click "Import inventory" to load your weapons, exotics and armor from Bungie.',
      invImportBtn: 'Import inventory',
      invTypeNone: 'No items of this type in your inventory.',
      invNoMatch: (q) => `No results for “${q}”.`,
      invNoMatchHint: 'Try another name (e.g. Wish-Ender, Arbalest) or change the filter.',
      invShowing: (shown, total) => `Showing ${shown} of ${total} items.`,
      invRefine: 'Refine your search to see more.',
      invSelected: (n) => `· ${n} selected for builds.`,
      filterAll: 'All', filterWeapons: 'Weapons', filterExotics: 'Exotics', filterArmor: 'Armor',
      metaBungie: 'Bungie', metaMarked: (n) => `${n} selected`,
      metaConnected: (n) => `Connected · ${n} items`,
      metaOptional: 'Optional',
      connectBungie: 'Connect with Bungie',
      login: 'Log in', logout: 'Log out',
      apiNoKey: 'Not connected to Bungie. Showing the catalog.',
      apiKeySaved: 'API key saved. Loading manifest…',
      apiKeyMissing: 'Paste your Bungie API key to load the manifest.',
      apiKeyMissingOauth: 'Paste your Bungie API key before connecting with OAuth.',
      apiLoaded: (n) => `Manifest loaded (${n} modifiers available to add).`,
      apiRemoved: 'API key removed. Showing the catalog.',
      modsAdd: 'Add modifier…',
      modsSearch: 'Search modifier…',
      modsNoMore: 'No more modifiers to add.',
      modsRefine: 'Refine your search to see more.',
      modsRemove: 'Remove',
      modGroupChampions: 'Champions',
      modGroupSurvivability: 'Survivability',
      modGroupThreat: 'Threats',
      modGroupSurge: 'Surges',
      modGroupOther: 'Others',
      apiCouldNotLoad: (m) => `Could not load manifest: ${m}`,
      oauthNoSession: 'Not connected. Connect your Bungie account to import inventory.',
      oauthServerReady: 'OAuth is configured on the server. Click "Connect with Bungie" to sign in.',
      oauthNeedId: 'Enter your OAuth client_id (the number from your Bungie.net app) and click Connect.',
      oauthMissingId: 'Missing OAuth client_id. Enter it before connecting.',
      oauthStarting: 'Opening Bungie authorization…',
      oauthStartFail: (m) => `Could not start OAuth: ${m}`,
      oauthExpired: (name) => `Session expired (${name}). Connect again (public client has no refresh).`,
      oauthReady: (name) => `Connected as ${name}. You can click "Import inventory".`,
      oauthRevoked: (name) => `Bungie revoked authorization (${name}). The token in this browser no longer works: click "Connect with Bungie" and authorize again.`,
      oauthNotConnected: 'Not connected. Click "Connect with Bungie" first.',
      importing: 'Importing profile and inventory from Bungie…',
      importingSlow: 'The first import can take a while…',
      oauthOk: (name, n) => `Inventory imported (${name}): ${n} items. Used to mark your inventory.`,
      oauthFail: (m) => `Could not import: ${m}`,
      disconnected: 'Disconnected from Bungie. Imported inventory was cleared from this browser.',
      httpBlocked: 'OAuth does not work from a local file (file://). Open the app at https://127.0.0.1:8787/ (run node server.mjs and accept the local certificate warning).',
      useHttps: 'You are opening the app over HTTP. For OAuth, open https://127.0.0.1:8787/ (the server uses HTTPS with a local certificate).',
      httpsBlocked: (url) => `You are on HTTPS (${url}), but this is not the local server. Open the app at https://127.0.0.1:8787/ for OAuth to work.`,
      loadingManifest: 'Loading real modifiers from Bungie…',
      noMods: 'No modifiers for this activity.',
      mods: 'Modifiers',
      real: 'Real data (Bungie)',
      example: 'Catalog',
      unknown: 'Unknown',
      and: 'and',
      youLackLabel: '(missing)',
      goodFor: 'Ready to raid', partial: 'Needs adjustments', notIdeal: 'Poor fit',
      ready: 'Ready to use',
      noReqs: 'No required items: flexible loadout.',
      marksOwned: 'Mark what you own in "Your inventory" to refine recommendations.',
      loadoutReady: 'Loadout ready: you have the key items marked.',
      modCoverageAll: (n) => `Covers all ${n} active modifiers for this selection.`,
      modCoverageSome: (ok, total, miss) => `Covers ${ok}/${total} active modifiers, but missing: ${miss}.`,
      activityFit: (tags) => `Fits the activity (${tags}).`,
      noDirectCounter: (mods) => `No direct counter for: ${mods}.`,
      focusFit: (style) => `Matches the "${style}" priority.`,
      focusNo: (style) => `Not the best match for "${style}" priority.`,
      usesSubclass: (s) => `Uses ${s} subclass.`,
      usesOtherSubclass: (s, wanted) => `Uses ${s}, not ${wanted}.`,
      coversCounters: (c) => `Covers: ${c}.`,
      needsCounters: (c) => `Missing answers for: ${c}.`,
      hasAllRequired: 'You have all key gear.',
      hasSomeRequired: (have, total, miss) => `You have ${have}/${total} key pieces (${miss} missing).`,
      missingRequired: (miss) => `You are missing key gear: ${miss}.`,
      hasRecommended: (items) => `You also have useful optional items: ${items}.`,
      genericGood: 'Solid general build for this activity.',
      base: 'base',
      likes: 'Likes',
      like: 'Like',
      dislike: 'Unlike',
      forLabel: 'for',
      classWord: 'Class',
      subclassWord: 'Subclass',
      unknownSource: 'Unknown source',
      showing: (shown, total) => `Showing ${shown} of ${total} results. Refine your search to see more.`,
      selectedForBuilds: (n) => `${n} selected for builds`,
      needed: 'Missing', useful: 'Useful',
      adminBtn: 'Admin',
      adminTitle: 'Admin panel',
      adminClose: 'Close',
      adminGateReauth: 'Connect your Bungie account with an authorized account to manage builds.',
      adminGateForbidden: 'This Bungie account does not have admin permission.',
      adminGateError: 'Could not check the admin session. Please try again.',
      adminGateHint: 'Admin access depends on the list of authorized Bungie accounts on the server (ADMIN_MEMBERSHIP_IDS or .cache/admins.json).',
      adminConnect: 'Log in',
      adminRetry: 'Retry',
      adminChecking: 'Checking admin session…',
      adminSession: 'Admin session active',
      adminLogout: 'Sign out',
      adminFormNew: 'Post build',
      adminFormEdit: 'Edit build',
      adminName: 'Build name *',
      adminAuthor: 'Author',
      adminAuthorPlaceholder: 'Your name or clan (optional)',
      adminClass: 'Class',
      adminSubclass: 'Subclass',
      adminFocus: 'Focus',
      adminTags: 'Activities / tags',
      adminCounters: 'Champions / counters',
      adminRequired: 'Key gear (requirements)',
      adminRecommended: 'Recommended gear (optional)',
      adminRequiredHint: 'Search by name and add items from the full catalog. Used for the checklist and “missing”.',
      adminItemSearchPlaceholder: 'Search exotic, weapon or armor…',
      adminSetNamePlaceholder: 'Armor set name',
      adminRecommendedHint: 'Optional: items that improve the build.',
      adminLoadout: 'Loadout',
      adminAddRow: '+ Add row',
      adminRemoveRow: 'Remove row', adminRemoveItem: 'Remove item',
      adminSlot: 'Slot',
      adminItem: 'Item or note',
      adminItemPlaceholder: 'E.g. Synthoceps',
      adminWhy: 'Why it works (one reason per line)',
      adminVideo: 'YouTube video (optional)', adminVideoPlaceholder: 'https://www.youtube.com/watch?v=...',
      adminSetName: 'Set bonus (name)', adminSetPieces: 'Pieces for the bonus', adminSetText: 'What the set bonus grants', adminSetTextPlaceholder: 'Short description of the bonus',
      adminWhyPlaceholder: 'E.g. Great sustained survivability in hard content.',
      adminPublish: 'Post build',
      adminSave: 'Save changes',
      adminCancelEdit: 'Cancel edit',
      adminSaving: 'Saving…',
      adminSaved: 'Build posted.',
      adminUpdated: 'Changes saved.',
      adminDeleted: 'Build deleted.',
      adminDeleteConfirm: (name) => `Delete build “${name}”?`,
      adminListTitle: 'Builds posted by admin',
      adminListEmpty: 'You have not posted any builds yet.',
      adminEdit: 'Edit',
      adminDelete: 'Delete',
      adminErrName: 'Give the build a name (at least 3 characters).',
      adminErrLoadout: 'Add at least one loadout row with text.',
      adminErrAuth: 'Admin session expired. Reconnect your Bungie account.',
      adminErrSave: (m) => `Could not save: ${m}`,
      adminErrDelete: (m) => `Could not delete: ${m}`,
      adminFormEditTitle: 'Editing build',
    }
  };

  // Español sin voseo: la base es España (es-ES) y es-MX cambia el léxico
  // propio de México (seleccionar/presionar/agregar/link...) además de los
  // nombres de ítems del manifest es-MX.
  UI['es-es'] = UI.es;
  UI['es-mx'] = {
    ...UI.es,
    noBuildsFor: (f) => `No hay builds para ${f} con esta selección. Intenta con "Cualquiera".`,
    copied: 'Link copiado ✓',
    copy: 'Copiar link',
    copyTitle: 'Copia un link para compartir esta build por DM',
    copyDimTitle: 'Copia un link de DIM para importar esta build en DIM (pegar en DIM → Importar loadout)',
    landingLead: 'Selecciona la actividad y sus modificadores. Build Advisor te dice qué build llevar, qué te falta según tu inventario y te deja el loadout listo para importar en DIM.',
    landingCta: 'Selecciona tu actividad',
    step1Title: 'Selecciona',
    step2Title: 'Revisa',
    step2Body: 'Conecta tu inventario de Bungie (solo lectura) y revisa qué tienes y qué te falta.',
    step3Body: 'Un clic y el loadout queda listo para DIM, con ítems, notas y link para tu equipo.',
    pvItem1: 'Sinteceps',
    pvCheck1: 'Tienes Sinteceps',
    pvCaption: 'Vista previa de una build recomendada para Ocaso Gran Maestro: Titán Atadura, Banner of War, con Sinteceps y Terminadeseos. La checklist marca el equipo que tienes y el que te falta.',
    metaDescription: 'Selecciona actividad y modificadores en Destiny 2: build recomendada, checklist contra tu inventario de Bungie (solo lectura) y loadout listo para importar en DIM.',
    ogDescription: 'Selecciona actividad y modificadores: build recomendada, checklist contra tu inventario y loadout listo para importar en DIM.',
    watchVideo: 'Ver demostración',
    shareUnavailable: 'No se pudo copiar. Link:',
    invImport: 'Presiona "Importar inventario" para cargar tus armas, exóticos y armaduras desde Bungie.',
    invNoMatchHint: 'Intenta con otro nombre (ej. Wish-Ender, Arbalest) o cambia el filtro.',
    apiKeyMissing: 'Ingresa tu API key de Bungie para cargar el manifest.',
    apiKeyMissingOauth: 'Ingresa tu API key de Bungie antes de conectar con OAuth.',
    apiLoaded: (n) => `Manifest cargado (${n} modificadores disponibles para agregar).`,
    modsAdd: 'Agregar modificador…',
    modsNoMore: 'No hay más modificadores para agregar.',
    oauthServerReady: 'OAuth configurado en el servidor. Presiona "Conectar con Bungie" para iniciar sesión.',
    oauthNeedId: 'Escribe tu OAuth client_id (el número de tu app en Bungie.net) y presiona Conectar.',
    oauthReady: (name) => `Conectado como ${name}. Puedes presionar "Importar inventario".`,
    oauthRevoked: (name) => `Bungie revocó la autorización (${name}). El token en este navegador ya no sirve: presiona "Conectar con Bungie" y autoriza de nuevo.`,
    oauthNotConnected: 'No estás conectado. Presiona "Conectar con Bungie" primero.',
    adminChecking: 'Verificando sesión de admin…',
    adminRequiredHint: 'Busca por nombre y agrega ítems del catálogo completo. Se usa para la checklist y “Te falta”.',
    adminAddRow: '+ Agregar fila',
    adminItemPlaceholder: 'Ej. Sinteceps',
    adminErrLoadout: 'Agrega al menos una fila con texto al loadout.',
    adminDelete: 'Eliminar'
  };

  function langVariant(code) {
    const c = String(code || '').toLowerCase().trim();
    if (!c) return '';
    if (c.startsWith('en')) return 'en';
    if (c === 'es-mx' || c.startsWith('es-419')) return 'es-mx';
    if (c.startsWith('es-es')) return 'es-es';
    if (c.startsWith('es-')) return 'es-mx';
    if (c === 'es') return 'es-mx';
    return '';
  }

  function detectLang() {
    try {
      const params = new URLSearchParams(location.search);
      const forced = langVariant(params.get('lang') || localStorage.getItem('d2-lang') || '');
      if (forced) return forced;
    } catch {}
    const prefs = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language || 'es'];
    for (const l of prefs) {
      const v = langVariant(l);
      if (v) return v;
    }
    return 'es-mx';
  }

  let LANG = detectLang();
  const t = (key, ...args) => {
    const v = (UI[LANG] && UI[LANG][key]) ?? UI.es[key] ?? key;
    return typeof v === 'function' ? v(...args) : v;
  };
  function loc(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (LANG === 'es-mx') return v.mx || v.es || v.en || '';
      if (LANG === 'en') return v.en || v.es || v.mx || '';
      return v.es || v.en || v.mx || '';
    }
    return String(v ?? '');
  }
  // Nombre visible de un ítem del inventario importado según la variante activa.
  function inventoryDisplayName(item) {
    if (!item) return '';
    if (LANG === 'en') return item.nameEn || item.nameEs || item.name || '';
    if (LANG === 'es-mx') return item.nameMx || item.nameEs || item.name || '';
    return item.nameEs || item.name || item.nameEn || '';
  }
  function variantValue(v) { return typeof v === 'object' ? (v.es || v.en || '') : String(v || ''); }
  function sameVariant(a, b) {
    const aa = String(a || ''), bb = String(b || '');
    if (!aa || !bb) return false;
    if (aa === bb) return true;
    for (const act of ACTIVITIES) {
      for (const v of (act.variants || [])) {
        if (v && typeof v === 'object') {
          const vals = [v.es, v.en].filter(Boolean);
          if (vals.includes(aa) && vals.includes(bb)) return true;
        }
      }
    }
    return false;
  }
  function localizeVariant(activity, stored) {
    const sVal = String(stored || '');
    const found = (activity.variants || []).find(v => sameVariant(variantValue(v), sVal));
    return variantValue(found || (activity.variants || [])[0] || '');
  }
  function localizeItemName(item) {
    // item is catalog item (INVENTORY_ITEMS) or inventory item
    if (!item) return '';
    if (item.name && typeof item.name === 'object') return loc(item.name);
    return inventoryDisplayName(item);
  }
  function catalogDisplayName(catalogItem) {
    if (!catalogItem) return '';
    if (catalogItem.name && typeof catalogItem.name === 'object') return loc(catalogItem.name);
    return String(catalogItem.name || '');
  }
  // Filtros excluyentes: un arma/armadura exótica sale SOLO en "Exóticos",
  // no se duplica en "Armas" ni en "Armadura". Así los conteos suman el total.
  const INV_FILTERS = [
    { id: 'all', labelKey: 'filterAll', test: it => isGearItem(it) },
    { id: 'weapons', labelKey: 'filterWeapons', test: it => it.itemType === 3 && !isExoticItem(it) },
    { id: 'exotic', labelKey: 'filterExotics', test: it => isExoticGearItem(it) },
    { id: 'armor', labelKey: 'filterArmor', test: it => it.itemType === 2 && !isExoticItem(it) }
  ];

  // Modificadores curados (siempre disponibles como chips rápidos).
  // Los modificadores reales del manifest (cientos) se guardan aparte y solo
  // se muestran si el usuario los añade desde el buscador "Añadir modificador".
  let MODS = [...MODIFIERS];
  let MANIFEST_MODS = [];
  // Builds publicadas desde el panel de admin (se cargan de /api/builds).
  let ADMIN_BUILDS = [];
  // Likes compartidos del servidor: conteos por build y votos ya sincronizados
  // de este visitante (los likes locales sin sincronizar suman +1 al mostrar).
  let SERVER_LIKE_COUNTS = {};
  const SYNCED_LIKES = new Set();
  let adminEditingId = null;

  const state = {
    activityId: ACTIVITIES[0].id,
    activityQuery: '',
    variant: variantValue(ACTIVITIES[0].variants[0]),
    selectedMods: new Set(ACTIVITIES[0].defaultModifiers),
    owned: new Set(INVENTORY_ITEMS.map(i => i.id)),
    inventory: [],
    selected: new Set(),
    invQuery: '',
    invFilter: 'all',
    bungieProfile: null,
    style: 'balanced',
    classFilter: 'all',
    subclass: 'all',
    compact: true,
    view: 'recommended',
    liked: new Set(),
    sharedBuildId: null,
    modSearch: ''
  };

  const CATALOG_BY_KEY = new Map();
  for (const item of INVENTORY_ITEMS) {
    const key = itemKey(item.bungieName || loc(item.name));
    if (!CATALOG_BY_KEY.has(key)) CATALOG_BY_KEY.set(key, []);
    CATALOG_BY_KEY.get(key).push(item);
  }

  function byId(list, id) { return list.find(x => x.id === id); }
  // Catálogo base + builds publicadas por admin.
  function allBuilds() { return ADMIN_BUILDS.length ? ADMIN_BUILDS.concat(BUILDS) : BUILDS; }
  function getActivity() { return byId(ACTIVITIES, state.activityId) || ACTIVITIES[0]; }
  function getLikes(buildId) {
    const base = Object.prototype.hasOwnProperty.call(SERVER_LIKE_COUNTS, buildId) ? SERVER_LIKE_COUNTS[buildId] : 0;
    return Math.max(0, base + (state.liked.has(buildId) && !SYNCED_LIKES.has(buildId) ? 1 : 0));
  }

  // Al iniciar sesión, los likes dados como anónimo pasan a la cuenta.
  function migrateLocalLikes() {
    for (const id of [...state.liked]) {
      if (!SYNCED_LIKES.has(id)) syncLikeToServer(id, true);
    }
  }

  // Sincroniza el voto con el servidor; si falla queda como favorito local.
  function syncLikeToServer(buildId, liked) {
    try {
      fetch('/api/likes', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ buildId, liked })
      }).then(async (res) => {
        if (!res.ok) return;
        const d = await res.json().catch(() => null);
        if (d && typeof d.likes === 'number') {
          SERVER_LIKE_COUNTS[buildId] = d.likes;
          if (d.liked) SYNCED_LIKES.add(buildId); else SYNCED_LIKES.delete(buildId);
        }
      }).catch(() => { /* favorito local */ });
    } catch { /* favorito local */ }
  }

  function saveState() {
    try {
      // Solo preferencias de la UI. El inventario importado y el perfil de Bungie
      // son datos de la sesión y nunca se escriben en localStorage.
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        activityId: state.activityId,
        variant: state.variant,
        selectedMods: [...state.selectedMods],
        style: state.style,
        classFilter: state.classFilter,
        subclass: state.subclass,
        compact: state.compact,
        view: state.view,
        liked: [...state.liked]
      }));
    } catch { /* ignore */ }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return;
      if (byId(ACTIVITIES, p.activityId)) state.activityId = p.activityId;
      const activity = getActivity();
      state.variant = localizeVariant(activity, p.variant);
      const modIds = new Set(MODS.map(m => m.id));
      state.selectedMods = new Set((p.selectedMods || []).filter(id => modIds.has(id) || /^mf_\d+$/.test(String(id))));
      const styles = ['balanced', 'survivability', 'dps', 'adclear', 'support'];
      state.style = styles.includes(p.style) ? p.style : 'balanced';
      const classFilters = ['all', 'Titán', 'Cazador', 'Hechicero'];
      state.classFilter = classFilters.includes(p.classFilter) ? p.classFilter : 'all';
      const subclasses = ['all', 'Solar', 'Arco', 'Vacío', 'Atadura', 'Estasis', 'Prismática'];
      state.subclass = subclasses.includes(p.subclass) ? p.subclass : 'all';
      // El modo compacto es siempre el activo (sin toggle).
      state.compact = true;
      const views = ['recommended', 'saved', 'popular'];
      state.view = views.includes(p.view) ? p.view : 'recommended';
      const buildIds = new Set(BUILDS.map(b => b.id));
      // Los ids "admin_..." pueden referirse a builds publicadas que aún no se han cargado.
      state.liked = new Set((p.liked || []).filter(id => buildIds.has(id) || /^admin_[a-z0-9_]+$/i.test(String(id))));
      // Versiones anteriores guardaban inventario, perfil y selección en
      // localStorage. Se descartan y se reescribe solo con preferencias.
      if ('inventory' in p || 'bungieProfile' in p || 'selected' in p) saveState();
      const catalogIds = new Set(INVENTORY_ITEMS.map(i => i.id));
      const legacy = (Array.isArray(p.owned) ? p.owned : []).filter(id => catalogIds.has(id));
      if (legacy.length) state.owned = new Set(legacy);
      else state.owned = new Set(catalogIds);
    } catch { /* ignore */ }
  }

  function normalize(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function renderActivityOptions() {
    const q = normalize(state.activityQuery);
    const filtered = ACTIVITIES.filter(a => {
      if (!q) return true;
      const names = [loc(a.name), a.name?.en, a.name?.es];
      const vars = (a.variants || []).flatMap(v => [loc(v), v?.en, v?.es]);
      return normalize([...names, ...vars].filter(Boolean).join(' ')).includes(q);
    });
    const list = filtered.length ? filtered : (q ? [] : ACTIVITIES);
    if (!list.length) {
      activitySelect.innerHTML = `<option value="">${escapeHtml(t('noActivity'))}</option>`;
      if (activitySelectMini) activitySelectMini.innerHTML = activitySelect.innerHTML;
      return;
    }
    const optionsHtml = list.map(a => `<option value="${a.id}">${escapeHtml(loc(a.name))}</option>`).join('');
    activitySelect.innerHTML = optionsHtml;
    if (activitySelectMini) activitySelectMini.innerHTML = optionsHtml;
    if (!list.some(a => a.id === state.activityId)) {
      state.activityId = list[0].id;
      const activity = getActivity();
      state.variant = variantValue(activity.variants[0]);
      state.selectedMods = new Set(activity.defaultModifiers);
    }
    activitySelect.value = state.activityId;
    if (activitySelectMini) activitySelectMini.value = state.activityId;
  }

  function renderVariantOptions() {
    const activity = getActivity();
    variantSelect.innerHTML = activity.variants.map(v => {
      const val = variantValue(v);
      return `<option value="${escapeAttr(val)}">${escapeHtml(loc(v))}</option>`;
    }).join('');
    const match = activity.variants.find(v => sameVariant(variantValue(v), state.variant));
    state.variant = variantValue(match || activity.variants[0]);
    variantSelect.value = state.variant;
  }

  function getModById(id) {
    return MODS.find(m => m.id === id) || MANIFEST_MODS.find(m => m.id === id) || null;
  }

  // Chips visibles: los curados + los del manifest que el usuario haya añadido.
  function getVisibleModifiers() {
    const list = [...MODS];
    for (const m of MANIFEST_MODS) {
      if (state.selectedMods.has(m.id) && !list.some(x => x.id === m.id)) list.push(m);
    }
    return list;
  }

  function getAddableModifiers() {
    const q = normalize(state.modSearch || '');
    const shown = new Set(getVisibleModifiers().map(m => m.id));
    return MANIFEST_MODS.filter(m => {
      if (shown.has(m.id)) return false;
      if (!q) return true;
      return normalize([loc(m.label), m.name, m.hash].filter(Boolean).join(' ')).includes(q);
    });
  }

  function renderModOptions() {
    if (!modOptionsEl) return;
    if (!MANIFEST_MODS.length) { modOptionsEl.innerHTML = ''; return; }
    const addable = getAddableModifiers();
    const LIMIT = 60;
    if (!addable.length) {
      modOptionsEl.innerHTML = `<p class="mod-empty">${escapeHtml(t('modsNoMore'))}</p>`;
      return;
    }
    const rows = addable.slice(0, LIMIT).map(m => {
      const label = loc(m.label || m.name || '');
      const icon = m.icon ? `<img class="mod-icon${/^https?:\/\//i.test(m.icon) ? '' : ' mod-icon-local'}" src="${escapeAttr(m.icon)}" alt="" aria-hidden="true" loading="lazy" />` : '';
      return `<button type="button" class="mod-option" data-add-mod="${escapeAttr(m.id)}" title="${escapeAttr(label)}">${icon}<span>${escapeHtml(label)}</span></button>`;
    }).join('');
    const more = addable.length > LIMIT ? `<p class="mod-empty">${escapeHtml(t('modsRefine'))}</p>` : '';
    modOptionsEl.innerHTML = rows + more;
  }

  // Orden y etiquetas de los grupos de modificadores en el panel.
  const MOD_GROUPS = [
    { tag: 'champions', labelKey: 'modGroupChampions' },
    { tag: 'survivability', labelKey: 'modGroupSurvivability' },
    { tag: 'threat', labelKey: 'modGroupThreat' },
    { tag: 'surge', labelKey: 'modGroupSurge' },
    { tag: 'other', labelKey: 'modGroupOther' }
  ];

  function renderModifiers() {
    const visible = getVisibleModifiers();
    const buckets = new Map(MOD_GROUPS.map(g => [g.tag, []]));
    for (const mod of visible) {
      const tag = buckets.has(mod.tag) ? mod.tag : 'other';
      buckets.get(tag).push(mod);
    }
    const chipHtml = (mod) => {
      const active = state.selectedMods.has(mod.id);
      const icon = mod.icon ? `<img class="mod-icon${/^https?:\/\//i.test(mod.icon) ? '' : ' mod-icon-local'}" src="${escapeAttr(mod.icon)}" alt="" aria-hidden="true" />` : '';
      const label = loc(mod.label);
      const tag = buckets.has(mod.tag) ? mod.tag : 'other';
      return `<button type="button" class="chip ${active ? 'active' : ''} ${mod.icon ? 'chip-icon' : ''}" data-mod="${escapeAttr(mod.id)}" data-mod-tag="${escapeAttr(tag)}" aria-pressed="${active}" aria-label="${escapeAttr(label)}" title="${escapeAttr(label)}">${icon}<span class="chip-label">${escapeHtml(label)}</span></button>`;
    };
    modifiersEl.innerHTML = MOD_GROUPS
      .filter(g => buckets.get(g.tag).length)
      .map(g => {
        const label = t(g.labelKey);
        return `<div class="mod-group" data-mod-group="${escapeAttr(g.tag)}" role="group" aria-label="${escapeAttr(label)}"><span class="mod-group-label" aria-hidden="true">${escapeHtml(label)}</span><div class="mod-group-chips">${buckets.get(g.tag).map(chipHtml).join('')}</div></div>`;
      })
      .join('');

    if (modAddDetails) modAddDetails.hidden = MANIFEST_MODS.length === 0;
    if (modAddSummary) modAddSummary.textContent = t('modsAdd');
    if (modSearchInput) {
      if (modSearchInput.value !== state.modSearch) modSearchInput.value = state.modSearch;
      modSearchInput.placeholder = t('modsSearch');
      modSearchInput.setAttribute('aria-label', t('modsSearch'));
    }
    renderModOptions();
  }

  // ---------- Inventario real (Bungie) ----------
  function isGearItem(it) {
    return !!it && GEAR_ITEM_TYPES.has(Number(it.itemType));
  }

  function normalizeInventoryItem(raw) {
    if (!raw || raw.hash == null) return null;
    const toInt = (v, def) => { const n = Number(v); return Number.isFinite(n) ? n : def; };
    const itemType = toInt(raw.itemType, -1);
    // Solo armas y armaduras: los materiales (itemType 1/6, etc.) no van al caso.
    if (!GEAR_ITEM_TYPES.has(itemType)) return null;
    const nameEs = String(raw.name || raw.nameEn || raw.nameMx || '').trim();
    const nameEn = String(raw.nameEn || raw.name || raw.nameMx || '').trim();
    const nameMx = String(raw.nameMx || raw.name || raw.nameEn || '').trim();
    const item = {
      hash: raw.hash,
      name: '',
      nameEs,
      nameEn,
      nameMx,
      icon: typeof raw.icon === 'string' ? raw.icon : '',
      itemType,
      itemTypeDisplayName: String(raw.itemTypeDisplayName || ''),
      tierType: toInt(raw.tierType, 0),
      tierTypeName: String(raw.tierTypeName || ''),
      classType: toInt(raw.classType, 3),
      equipped: !!raw.equipped,
      count: Math.max(1, toInt(raw.count, 1))
    };
    item.name = inventoryDisplayName(item);
    if (!item.name) return null;
    return item;
  }

  // Al cambiar de idioma en sitio, recalcular el nombre visible desde los
  // campos por variante ya guardados (sin reimportar el inventario).
  function refreshInventoryItemNames() {
    for (const it of state.inventory) {
      it.name = inventoryDisplayName(it);
    }
  }

  function isExoticItem(it) {
    const n = normalize(it.tierTypeName || '');
    return it.tierType === 6 || n === 'exotic' || n === 'exotico' || n === 'excepcional';
  }

  // "Exóticos" = solo armas exóticas y armaduras exóticas (nunca materiales).
  function isExoticGearItem(it) {
    return isGearItem(it) && isExoticItem(it);
  }

  function itemKey(name) { return normalize(name); }

  function tierLabel(it) {
    const n = normalize(it.tierTypeName || '');
    const names = LANG === 'en'
      ? { 6: 'Exotic', 5: 'Legendary', 4: 'Rare', 3: 'Uncommon', 2: 'Common', 1: 'Basic' }
      : { 6: 'Exótico', 5: 'Legendario', 4: 'Raro', 3: 'Poco común', 2: 'Común', 1: 'Básico' };
    if (names[it.tierType]) return names[it.tierType];
    if (n === 'exotic' || n === 'exotico' || n === 'excepcional') return LANG === 'en' ? 'Exotic' : 'Exótico';
    if (n === 'legendary' || n === 'legendario' || n === 'leyenda') return LANG === 'en' ? 'Legendary' : 'Legendario';
    if (n === 'rare' || n === 'raro') return LANG === 'en' ? 'Rare' : 'Raro';
    if (n === 'uncommon' || n === 'poco comun') return LANG === 'en' ? 'Uncommon' : 'Poco común';
    if (n === 'common' || n === 'comun') return LANG === 'en' ? 'Common' : 'Común';
    return it.tierTypeName || t('unknown');
  }

  function classLabel(classType) {
    if (LANG === 'en') return ({ 0: 'Titan', 1: 'Hunter', 2: 'Warlock', 3: '' })[classType] || '';
    return ({ 0: 'Titán', 1: 'Cazador', 2: 'Hechicero', 3: '' })[classType] || '';
  }

  function inventoryItemMeta(it) {
    const bits = [tierLabel(it)];
    if (it.itemTypeDisplayName) bits.push(it.itemTypeDisplayName);
    const cls = classLabel(it.classType);
    if (cls) bits.push(cls);
    if (it.equipped) bits.push(LANG === 'en' ? 'Equipped' : 'En uso');
    if (it.count > 1) bits.push('×' + it.count);
    return bits.filter(Boolean).join(' · ');
  }

  function catalogItemForInventoryItem(it) {
    const candidates = (CATALOG_BY_KEY.get(itemKey(it.nameEn)) || []).concat(CATALOG_BY_KEY.get(itemKey(it.name)) || []);
    if (!candidates.length) return null;
    const wantType = it.itemType === 2 ? 'exotic' : (it.itemType === 3 ? 'weapon' : null);
    return candidates.find(c => !wantType || c.type === wantType) || candidates[0];
  }

  function recomputeOwned() {
    const owned = new Set();
    for (const it of state.inventory) {
      if (!state.selected.has(String(it.hash))) continue;
      const cat = catalogItemForInventoryItem(it);
      if (cat) owned.add(cat.id);
      if (it.hash != null) owned.add(`itm_${it.hash}`);
    }
    state.owned = owned;
  }

  function getFilteredInventory() {
    const q = normalize(state.invQuery);
    const filter = INV_FILTERS.find(f => f.id === state.invFilter) || INV_FILTERS[0];
    return state.inventory.filter(it => {
      if (!filter.test(it)) return false;
      if (!q) return true;
      return normalize([it.name, it.nameEs, it.nameMx, it.nameEn, it.itemTypeDisplayName, it.tierTypeName, tierLabel(it)].join(' ')).includes(q);
    });
  }

  function renderInventoryFilters() {
    if (!inventoryFilters) return;
    inventoryFilters.innerHTML = INV_FILTERS.map(f => {
      const count = state.inventory.filter(it => f.test(it)).length;
      const active = state.invFilter === f.id;
      return `<button type="button" class="inv-filter ${active ? 'active' : ''}" data-inv-filter="${f.id}" aria-pressed="${active}">${escapeHtml(t(f.labelKey))} <span class="inv-filter-count">${count}</span></button>`;
    }).join('');
  }

  function renderInventorySummary(listLength, shown) {
    if (!inventorySummary) return;
    if (!state.inventory.length) { inventorySummary.hidden = true; inventorySummary.textContent = ''; return; }
    const bits = [t('invShowing', shown, listLength)];
    if (shown < listLength) bits.push(t('invRefine'));
    const selectedTotal = state.selected.size;
    if (selectedTotal) bits.push(t('invSelected', selectedTotal));
    inventorySummary.hidden = false;
    inventorySummary.textContent = bits.join(' ');
  }

  function renderInventoryList() {
    if (!inventoryEl) return;
    if (!state.inventory.length) {
      const connected = !!(state.bungieProfile && state.bungieProfile.displayName);
      inventoryEl.innerHTML = `
        <div class="inv-empty">
          <p class="inv-empty-title">${escapeHtml(t('invNone'))}</p>
          <p class="inv-empty-text">${escapeHtml(t('invImport'))}</p>
          ${connected ? `<button type="button" class="btn-small" data-import-now>${escapeHtml(t('invImportBtn'))}</button>` : `<button type="button" class="btn-small" data-open-oauth>${escapeHtml(t('login'))}</button>`}
        </div>`;
      return;
    }
    const list = getFilteredInventory();
    const shown = list.slice(0, MAX_INV_ROWS);
    renderInventorySummary(list.length, shown.length);

    if (!list.length) {
      const q = (state.invQuery || '').trim();
      inventoryEl.innerHTML = q
        ? `<div class="inv-empty inv-empty-compact inv-noresults"><p class="inv-empty-title">${escapeHtml(t('invNoMatch', q))}</p><p class="inv-empty-text">${escapeHtml(t('invNoMatchHint'))}</p></div>`
        : `<div class="inv-empty inv-empty-compact"><p class="inv-empty-title">${escapeHtml(t('invTypeNone'))}</p></div>`;
      return;
    }

    inventoryEl.innerHTML = shown.map(it => {
      const hash = String(it.hash);
      const checked = state.selected.has(hash);
      const displayName = inventoryDisplayName(it);
      const meta = inventoryItemMeta(it);
      const icon = it.icon ? `<img class="inv-thumb" src="${escapeAttr(it.icon)}" alt="" loading="lazy" decoding="async" />` : '';
      return `
        <label class="inv-item ${checked ? 'selected' : ''} ${it.equipped ? 'equipped' : ''}" title="${escapeAttr(displayName)}">
          <input type="checkbox" data-inv-hash="${escapeAttr(hash)}" ${checked ? 'checked' : ''} aria-label="${escapeAttr(t('selectItem', displayName))}" />
          <span class="inv-thumb-wrap" aria-hidden="true">
            <span class="inv-thumb-fallback">◆</span>
            ${icon}
          </span>
          <span class="inv-text">
            <span class="inv-name">${escapeHtml(displayName)}</span>
            ${meta ? `<span class="inv-meta">${escapeHtml(meta)}</span>` : ''}
          </span>
        </label>`;
    }).join('');
  }

  function renderInventory() {
    if (!inventoryTools) return;
    const hasItems = state.inventory.length > 0;
    inventoryTools.hidden = !hasItems;
    if (inventorySearch && inventorySearch.value !== state.invQuery) inventorySearch.value = state.invQuery;
    renderInventoryFilters();
    renderInventoryList();
  }

  function updateInventoryMeta() {
    if (!inventoryMeta) return;
    if (state.bungieProfile && state.bungieProfile.displayName) {
      const total = state.inventory.length || Number(state.bungieProfile.totalItems) || 0;
      inventoryMeta.textContent = `${t('metaBungie')} · ${state.bungieProfile.displayName}${total ? ` (${total})` : ''}`;
    } else if (state.inventory.length) {
      inventoryMeta.textContent = `${t('metaBungie')} · ${state.inventory.length}`;
    } else {
      inventoryMeta.textContent = t('metaMarked', state.selected.size);
    }
  }

  function itemById(id) { return byId(INVENTORY_ITEMS, id); }

  function localizedMetaName(meta) {
    if (!meta || typeof meta !== 'object') return '';
    if (meta.name && typeof meta.name === 'object') return loc(meta.name);
    if (LANG === 'en') return meta.nameEn || meta.nameEs || meta.name || '';
    if (LANG === 'es-mx') return meta.nameMx || meta.nameEs || meta.name || meta.nameEn || '';
    return meta.nameEs || meta.name || meta.nameEn || '';
  }

  // Nombre visible de un ítem de build: catálogo curado o metadatos del manifest.
  function buildItemName(build, id) {
    const cat = itemById(id);
    if (cat) return catalogDisplayName(cat);
    const meta = buildItemMeta(build, id);
    if (!meta) return id;
    return localizedMetaName(meta) || id;
  }
  function getSelectedModifierObjects() {
    return [...state.selectedMods].map(getModById).filter(Boolean);
  }

  function scoreBuild(build, ctx) {
    let score = 0;
    const reasons = [];
    const warnings = [];
    const positives = [];

    const activityOverlap = build.tags.filter(t => ctx.activity.tags.includes(t));
    score += activityOverlap.length * 8;
    if (activityOverlap.length) positives.push(t('activityFit', formatTags(activityOverlap)));

    if (state.style === 'balanced') {
      score += 5;
    } else if (build.focus.includes(state.style) || build.tags.includes(state.style)) {
      score += 18;
      positives.push(t('focusFit', labelStyle(state.style)));
    } else {
      score -= 6;
      warnings.push(t('focusNo', labelStyle(state.style)));
    }

    if (state.subclass !== 'all') {
      if (build.subclass === state.subclass) {
        score += 20;
        positives.push(t('usesSubclass', labelSubclass(state.subclass)));
      } else if (build.subclass === 'A elección' || build.subclass === 'Any' || build.subclass === "A eleccion") {
        score += 4;
      } else {
        score -= 18;
        warnings.push(t('usesOtherSubclass', labelSubclass(build.subclass), labelSubclass(state.subclass)));
      }
    }

    const counters = new Set(build.counters || []);
    const covered = [];
    const unmet = [];
    for (const mod of ctx.modifiers) {
      const ok = (mod.counters || []).some(c => counters.has(c));
      if (ok) { score += 18; covered.push(mod); }
      else { score -= 8; unmet.push(mod); }
    }

    if (covered.length) positives.push(t('coversCounters', covered.map(m => loc(m.label)).join(', ')));
    if (unmet.length) warnings.push(t('needsCounters', unmet.map(m => loc(m.label)).join(', ')));

    const required = build.required || [];
    const recommended = build.recommended || [];
    const ownedRequired = required.filter(id => state.owned.has(id));
    const missingRequired = required.filter(id => !state.owned.has(id));
    const ownedRecommended = recommended.filter(id => state.owned.has(id));
    const missingRecommended = recommended.filter(id => !state.owned.has(id));

    if (required.length === 0) {
      score += 8;
      positives.push(t('genericGood'));
    } else {
      score += ownedRequired.length * 14;
      score -= missingRequired.length * 16;
      if (missingRequired.length === 0) positives.push(t('hasAllRequired'));
      else if (ownedRequired.length > 0) warnings.push(t('hasSomeRequired', ownedRequired.length, required.length, missingRequired.map(id => buildItemName(build, id)).join(', ')));
      else warnings.push(t('missingRequired', missingRequired.map(id => buildItemName(build, id)).join(', ')));
    }

    if (ownedRecommended.length) {
      score += ownedRecommended.length * 4;
      positives.push(t('hasRecommended', ownedRecommended.map(id => buildItemName(build, id)).join(', ')));
    }

    const checklist = buildChecklist(build, ctx, missingRequired, missingRecommended);
    const fit = computeFit({ positives, warnings, missingRequired, covered, unmet, activityOverlap: activityOverlap.length });

    return {
      build, score, covered, unmet, missingRequired, missingRecommended,
      ownedRequired, ownedRecommended, reasons: positives.slice(0, 3),
      warnings: warnings.slice(0, 2), checklist, fit
    };
  }

  function computeFit({ positives, warnings, missingRequired, covered, unmet, activityOverlap }) {
    let label = t('partial');
    let cls = 'fit-mid';
    if (missingRequired.length > 0 && positives.length <= 1) { label = t('notIdeal'); cls = 'fit-bad'; }
    else if (warnings.length === 0 && (covered.length > 0 || activityOverlap > 0)) { label = t('goodFor'); cls = 'fit-good'; }
    else if (positives.length >= warnings.length) { label = t('partial'); cls = 'fit-mid'; }
    else { label = t('notIdeal'); cls = 'fit-bad'; }
    return { label, cls };
  }

  function buildChecklist(build, ctx, missingRequired, missingRecommended) {
    const items = [];
    for (const id of missingRequired) {
      const it = itemById(id);
      const name = buildItemName(build, id);
      const alternatives = it ? findAlternatives(it, build) : [];
      items.push({
        text: alternatives.length
          ? `${t('missingKey')} ${name} → ${LANG==='en'?'alternatives':'alternativas'}: ${alternatives.join(', ')}`
          : `${t('missingKey')} ${name}`,
        cls: 'is-missing'
      });
    }
    for (const id of missingRecommended) {
      items.push({ text: `${t('optional')} ${buildItemName(build, id)}`, cls: 'is-warn' });
    }
    if (build.setBonus && build.setBonus.name) {
      const pieces = build.setBonus.pieces ? ` · ${build.setBonus.pieces} ${t('piecesWord')}` : '';
      items.push({ text: `${t('setBonusWord')}: ${build.setBonus.name}${pieces}`, cls: 'is-warn' });
    }
    const selectedMods = ctx.modifiers;
    const counters = new Set(build.counters || []);
    const unmet = selectedMods.filter(m => !(m.counters || []).some(c => counters.has(c)));
    if (unmet.length) items.push({ text: t('noDirectCounter', unmet.map(m => loc(m.label)).join(', ')), cls: 'is-warn' });
    else if (selectedMods.length) items.push({ text: t('modCoverageAll', selectedMods.length), cls: 'is-ok' });
    else items.push({ text: t('noSpecial'), cls: 'is-ok' });

    if (!items.length) items.push({ text: t('ready'), cls: 'is-ok' });
    const seen = new Set();
    return items.filter(it => { const k = it.text; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 6);
  }

  function findAlternatives(item, build) {
    const wanted = (item.tags || []).filter(t => t.startsWith('anti_') || t === 'shield_match' || build.tags.includes(t) || build.focus.includes(t));
    if (!wanted.length) return [];
    return INVENTORY_ITEMS
      .filter(i => i.id !== item.id && state.owned.has(i.id) && i.type === item.type)
      .filter(i => (i.tags || []).some(t => wanted.includes(t)))
      .slice(0, 2)
      .map(i => catalogDisplayName(i));
  }

  function getRecommended() {
    const activity = getActivity();
    const ctx = { activity, modifiers: getSelectedModifierObjects() };
    let pool = allBuilds();
    if (state.classFilter !== 'all') pool = pool.filter(b => b.class === state.classFilter || b.class === 'Cualquiera');
    if (state.subclass !== 'all') pool = pool.filter(b => b.subclass === state.subclass || b.subclass === 'A elección');
    const ranked = pool.map(b => scoreBuild(b, ctx)).sort((a, b) => b.score - a.score || getLikes(b.build.id) - getLikes(a.build.id));
    return { ctx, items: ranked.slice(0, 3) };
  }
  function getSaved() {
    const activity = getActivity();
    const ctx = { activity, modifiers: getSelectedModifierObjects() };
    return { ctx, items: allBuilds().filter(b => state.liked.has(b.id)).map(b => scoreBuild(b, ctx)).sort((a, b) => b.score - a.score) };
  }
  function getPopular() {
    const activity = getActivity();
    const ctx = { activity, modifiers: getSelectedModifierObjects() };
    return { ctx, items: allBuilds().map(b => scoreBuild(b, ctx)).sort((a, b) => getLikes(b.build.id) - getLikes(a.build.id) || b.score - a.score) };
  }

  function clearSharedMode() {
    if (!state.sharedBuildId) return;
    state.sharedBuildId = null;
    try {
      const url = new URL(location.href);
      url.searchParams.delete('build');
      url.searchParams.delete('activity');
      url.searchParams.delete('variant');
      history.replaceState({}, '', url.pathname + (url.search || '') + (url.hash || ''));
    } catch { /* ignore */ }
  }

  function checklistHtml(checklist) {
    return `
      <div class="section-block">
        <h3 class="section-title">${escapeHtml(t('checklist'))}</h3>
        <div class="checklist">
          ${checklist.map(i => `<div class="check-item ${i.cls}">${escapeHtml(i.text)}</div>`).join('')}
        </div>
      </div>`;
  }

  function recommend() {
    renderViewTabs();
    const activity = getActivity();
    const ctx = { activity, modifiers: getSelectedModifierObjects() };
    const ctxMods = ctx.modifiers;
    const activityName = loc(activity.name);
    const variantName = loc(activity.variants.find(v => sameVariant(variantValue(v), state.variant)) || state.variant);
    contextPill.textContent = `${activityName} / ${variantName}${state.classFilter !== 'all' ? ` · ${labelClass(state.classFilter)}` : ''} · ${t('contextMods', ctxMods.length)}`;

    // Build compartida por enlace (?build=id): se muestra esa build aunque no
    // esté entre las 3 primeras recomendadas para la selección actual.
    const sharedBuild = state.sharedBuildId ? byId(allBuilds(), state.sharedBuildId) : null;
    if (sharedBuild) {
      const r = scoreBuild(sharedBuild, ctx);
      const checklist = r.checklist.length ? r.checklist : [{ text: t('noSpecial'), cls: 'is-ok' }];
      recommendationsEl.innerHTML = `
        <div class="shared-bar">
          <button type="button" class="btn-small" data-clear-shared>← ${escapeHtml(t('backToRecommended'))}</button>
        </div>
        ${renderBuildCard(r, true, ctx, { shared: true })}
        ${checklistHtml(checklist)}
      `;
      saveState();
      return;
    }

    let result;
    if (state.view === 'saved') result = getSaved();
    else if (state.view === 'popular') result = getPopular();
    else result = getRecommended();

    const { items } = result;

    if (!items.length) {
      const filterBits = [];
      if (state.classFilter !== 'all') filterBits.push(labelClass(state.classFilter));
      if (state.subclass !== 'all') filterBits.push(labelSubclass(state.subclass));
      const msg = state.view === 'saved'
        ? t('savedEmpty')
        : (filterBits.length ? t('noBuildsFor', filterBits.join(' + ')) : t('noResults'));
      recommendationsEl.innerHTML = `<div class="empty">${escapeHtml(msg)}</div>`;
      saveState();
      return;
    }

    if (state.view === 'popular') {
      recommendationsEl.innerHTML = items.map(r => renderListCard(r)).join('');
      saveState();
      return;
    }

    const primary = items[0];
    const alternatives = items.slice(1);
    const checklist = primary.checklist.length ? primary.checklist : [{ text: t('noSpecial'), cls: 'is-ok' }];

    recommendationsEl.innerHTML = `
      ${renderBuildCard(primary, true, ctx)}
      ${checklistHtml(checklist)}
      ${alternatives.length ? `
        <div class="section-block">
          <h3 class="section-title">${escapeHtml(t('also'))}</h3>
          <div class="alt-list">
            ${alternatives.map(r => renderAlt(r)).join('')}
          </div>
        </div>` : ''}
    `;

    saveState();
  }

  const ICON_HEART = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="6 3 20 12 6 21 6 3"/></svg>';

  function likeButtonHtml(build, liked, likes, compact = false) {
    const label = liked ? t('savedByYou') : t('like');
    return `<button type="button" class="like-btn ${compact ? 'like-btn-compact' : ''} ${liked ? 'liked' : ''}" data-like="${escapeAttr(build.id)}" aria-pressed="${liked}" aria-label="${escapeHtml((liked ? t('dislike') : t('like')) + ' ' + build.name)}" title="${liked ? escapeHtml(t('savedByYou')) : escapeHtml(t('save'))}"><span class="like-icon" aria-hidden="true">${ICON_HEART}</span><span class="like-text">${escapeHtml(label)}</span><span class="like-count">${likes}</span></button>`;
  }

  function copyButtonHtml(build) {
    return `<button type="button" class="btn-small copy-link-btn" data-copy="${escapeAttr(build.id)}" title="${escapeAttr(t('copyDimTitle'))}"><span class="copy-icon" aria-hidden="true"><img class="dim-icon" src="./assets/dim-icon.png" alt="" width="16" height="16"></span>${escapeHtml(t('copy'))}</button>`;
  }

  function youtubeVideoUrl(build) {
    const raw = String((build && build.videoUrl) || '').trim();
    if (!raw) return '';
    try {
      const u = new URL(raw);
      const host = u.hostname.replace(/^(www\.|m\.)/, '');
      if (u.protocol !== 'https:' || !['youtube.com', 'youtu.be'].includes(host)) return '';
      return u.toString();
    } catch { return ''; }
  }

  function setBonusHtml(build) {
    const sb = build && build.setBonus;
    if (!sb || !sb.name) return '';
    const pieces = sb.pieces ? ` · ${sb.pieces} ${escapeHtml(t('piecesWord'))}` : '';
    const desc = sb.description ? `<span class="set-bonus-desc">${escapeHtml(sb.description)}</span>` : '';
    return `<div class="set-bonus"><span class="set-bonus-name">${escapeHtml(t('setBonusWord'))}: ${escapeHtml(sb.name)}${pieces}</span>${desc}</div>`;
  }

  function videoLinkHtml(build) {
    const url = youtubeVideoUrl(build);
    if (!url) return '';
    return `<a class="btn-small video-link-btn" href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(`${t('watchVideo')}: ${build.name} (${t('opensNewTab')})`)}"><span class="video-icon" aria-hidden="true">${ICON_PLAY}</span>${escapeHtml(t('watchVideo'))}</a>`;
  }

  // Claves de color para CSS (tema con acentos por clase/subclase).
  function classColorKey(cls) {
    if (cls === 'Titán' || cls === 'Titan') return 'titan';
    if (cls === 'Cazador' || cls === 'Hunter') return 'hunter';
    if (cls === 'Hechicero' || cls === 'Warlock') return 'warlock';
    return 'any';
  }
  function subclassColorKey(sub) {
    const m = { 'Solar': 'solar', 'Arco': 'arc', 'Vacío': 'void', 'Atadura': 'strand', 'Estasis': 'stasis', 'Prismática': 'prismatic' };
    return m[sub] || 'any';
  }

  // Iconos oficiales de clase y subclase (manifest de Bungie).
  // Prismática tiene un icono por clase; "Cualquiera" y "A elección" no
  // tienen icono oficial y usan el rombo neutro.
  const CLASS_ICON_FILES = { titan: 'titan.png', hunter: 'hunter.png', warlock: 'warlock.png' };
  const SUBCLASS_ICON_FILES = {
    solar: 'solar.png',
    arc: 'arc.png',
    void: 'void.png',
    stasis: 'stasis.png',
    strand: 'strand.png'
  };
  const ANY_GLYPH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 4 20 12 12 20 4 12"/></svg>';

  function classGlyphHtml(classKey) {
    const file = CLASS_ICON_FILES[classKey];
    if (!file) return ANY_GLYPH;
    return `<img src="./assets/classes/${file}" width="20" height="20" alt="" loading="lazy" decoding="async" />`;
  }

  function subclassGlyphHtml(subKey, cls) {
    if (subKey === 'any') return ANY_GLYPH;
    let file = SUBCLASS_ICON_FILES[subKey];
    if (subKey === 'prismatic') {
      if (cls === 'Cazador' || cls === 'Hunter') file = 'prismatic-hunter.png';
      else if (cls === 'Hechicero' || cls === 'Warlock') file = 'prismatic-warlock.png';
      else file = 'prismatic-titan.png';
    }
    if (!file) return ANY_GLYPH;
    return `<img src="./assets/subclasses/${file}" width="20" height="20" alt="" loading="lazy" decoding="async" />`;
  }

  function buildMetaHtml(build) {
    const classKey = classColorKey(build.class);
    const subKey = subclassColorKey(build.subclass);
    const classLabel = `${t('classWord')}: ${labelClass(build.class)}`;
    const subclassLabel = `${t('subclassWord')}: ${labelSubclass(build.subclass)}`;
    // En las tarjetas la clase y la subclase van solo con su icono; el nombre
    // queda en title (tooltip) y aria-label para lectores de pantalla.
    const bits = [
      `<span class="meta-idents">` +
        `<span class="meta-class" data-class-key="${escapeAttr(classKey)}" role="img" aria-label="${escapeAttr(classLabel)}" title="${escapeAttr(classLabel)}">${classGlyphHtml(classKey)}</span>` +
        `<span class="meta-subclass" data-subclass-key="${escapeAttr(subKey)}" role="img" aria-label="${escapeAttr(subclassLabel)}" title="${escapeAttr(subclassLabel)}">${subclassGlyphHtml(subKey, build.class)}</span>` +
      `</span>`
    ];
    if (build.focus && build.focus.length) bits.push(`<span>${escapeHtml(build.focus.map(labelStyle).join(' · '))}</span>`);
    return `<div class="meta-line">${bits.join('')}</div>`;
  }

  function authorHtml(build) {
    const author = build.author || t('unknownSource');
    return `<div class="author-line">${LANG === 'en' ? 'by' : 'por'} ${escapeHtml(author)}</div>`;
  }

  function missingLineHtml(r) {
    const missingReqNames = r.missingRequired.map(id => buildItemName(r.build, id));
    const missingRecNames = r.missingRecommended.map(id => buildItemName(r.build, id));
    const missingParts = [];
    if (missingReqNames.length) missingParts.push(`<strong>${escapeHtml(t('missingKey'))}</strong> ${escapeHtml(missingReqNames.join(', '))}`);
    if (missingRecNames.length) missingParts.push(`<strong>${escapeHtml(t('optional'))}</strong> ${escapeHtml(missingRecNames.join(', '))}`);
    return missingParts.length ? `<div class="missing-line">${missingParts.join('<span class="sep">·</span>')}</div>` : '';
  }

  function renderListCard(r) {
    const b = r.build;
    const likes = getLikes(b.id);
    const liked = state.liked.has(b.id);
    const why = r.reasons.length ? r.reasons : [t('genericGood')];
    return `
      <article class="card card-compact list-card" data-build-id="${escapeAttr(b.id)}" data-class-key="${escapeAttr(classColorKey(b.class))}" data-subclass-key="${escapeAttr(subclassColorKey(b.subclass))}">
        <div class="card-top">
          <div class="card-title-wrap">
            <h3 class="card-title card-title-sm">${escapeHtml(b.name)}</h3>
            ${buildMetaHtml(b)}
            ${authorHtml(b)}
          </div>
          <div class="card-badges">
            <span class="fit-badge ${r.fit.cls}">${escapeHtml(r.fit.label)}</span>
          </div>
        </div>
        <div class="reason-row">
          ${why.map(w => `<span class="reason-pill">${escapeHtml(w)}</span>`).join('')}
        </div>
        ${missingLineHtml(r)}
        ${setBonusHtml(b)}
        <div class="list-loadout">
          <h4 class="subhead">${escapeHtml(t('loadout'))}</h4>
          <ul class="loadout-list">
            ${renderLoadout(b)}
          </ul>
        </div>
        <div class="card-actions">
          ${videoLinkHtml(b)}
          ${likeButtonHtml(b, liked, likes)}
          ${copyButtonHtml(b)}
        </div>
      </article>`;
  }

  function renderBuildCard(r, primary, ctx, opts = {}) {
    const b = r.build;
    const likes = getLikes(b.id);
    const liked = state.liked.has(b.id);
    const why = r.reasons.length ? r.reasons : [t('genericGood')];
    const eyebrow = opts.shared ? t('sharedBuild') : t('recommended');
    return `
      <article class="card ${primary ? 'card-primary' : 'card-compact'}" data-build-id="${escapeAttr(b.id)}" data-class-key="${escapeAttr(classColorKey(b.class))}" data-subclass-key="${escapeAttr(subclassColorKey(b.subclass))}">
        <div class="card-top">
          <div class="card-title-wrap">
            ${primary ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ''}
            <h3 class="card-title">${escapeHtml(b.name)}</h3>
            ${buildMetaHtml(b)}
            ${authorHtml(b)}
          </div>
          <div class="card-badges">
            <span class="fit-badge ${r.fit.cls}">${escapeHtml(r.fit.label)}</span>
          </div>
        </div>

        <div class="reason-row">
          ${why.map(w => `<span class="reason-pill">${escapeHtml(w)}</span>`).join('')}
        </div>
        ${missingLineHtml(r)}
        ${setBonusHtml(b)}

        <div class="card-columns">
          <div>
            <h4 class="subhead">${escapeHtml(t('why'))}</h4>
            <ul class="bullet-list">
              ${b.why.map(x => `<li>${escapeHtml(x)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="subhead">${escapeHtml(t('loadout'))}</h4>
            <ul class="loadout-list">
              ${renderLoadout(b)}
            </ul>
          </div>
        </div>

        <div class="card-actions">
          ${videoLinkHtml(b)}
          ${likeButtonHtml(b, liked, likes)}
          ${copyButtonHtml(b)}
        </div>
      </article>`;
  }

  function labelSlot(slot) {
    const m = {
      'Subclase': { es: 'Subclase', en: 'Subclass' },
      'Exótico': { es: 'Exótico', en: 'Exotic' },
      'Arma': { es: 'Arma', en: 'Weapon' },
      'Energética': { es: 'Energética', en: 'Energy' },
      'Pesada': { es: 'Pesada', en: 'Heavy' },
      'Mods': { es: 'Mods', en: 'Mods' },
      'Alternativa': { es: 'Alternativa', en: 'Alternative' },
      'Primaria': { es: 'Primaria', en: 'Primary' },
      'Especial': { es: 'Especial', en: 'Special' },
      'Stats': { es: 'Stats', en: 'Stats' }
    };
    return (m[slot] && m[slot][LANG]) || slot || '';
  }
  function loadoutIconUrl(entry, build) {
    const meta = entry.id ? buildItemMeta(build, entry.id) : null;
    const cat = entry.id ? itemById(entry.id) : null;
    const raw = entry.icon || (meta && meta.icon) || (cat && cat.icon) || '';
    if (!raw) return '';
    return /^https?:\/\//i.test(raw) ? raw : `https://www.bungie.net${raw.startsWith('/') ? '' : '/'}${raw}`;
  }

  // Texto de una fila de loadout con el nombre del ítem en el idioma activo,
  // conservando el sufijo libre (ej. "Sinteceps", "Terminadeseos (anti-barrera)").
  function loadoutDisplayItem(build, entry) {
    const text = String((entry && entry.item) || '');
    if (!entry || !entry.id) return text;
    const localized = buildItemName(build, entry.id);
    if (!localized) return text;
    const cat = itemById(entry.id);
    const meta = buildItemMeta(build, entry.id);
    const bases = [];
    if (cat) {
      if (cat.name && typeof cat.name === 'object') bases.push(cat.name.es, cat.name.en, cat.name.mx);
      else if (cat.name) bases.push(String(cat.name));
      if (cat.bungieName) bases.push(cat.bungieName);
    } else if (meta) {
      bases.push(meta.nameEs, meta.name, meta.nameEn, meta.nameMx);
    }
    for (const base of bases) {
      if (typeof base === 'string' && base && text.includes(base)) return text.replace(base, localized);
    }
    return text;
  }

  function renderLoadout(build) {
    return build.loadout.map(entry => {
      const owned = entry.id ? state.owned.has(entry.id) : true;
      const missingMark = entry.id && !owned ? ` <span class="missing-inline">${escapeHtml(t('youLack'))}</span>` : '';
      const icon = loadoutIconUrl(entry, build);
      const iconHtml = icon ? `<img class="loadout-icon" src="${escapeAttr(icon)}" alt="" loading="lazy">` : '';
      return `<li>${iconHtml}<span><strong>${escapeHtml(labelSlot(entry.slot))}:</strong> ${escapeHtml(loadoutDisplayItem(build, entry))}${missingMark}</span></li>`;
    }).join('');
  }

  function renderAlt(r) {
    const b = r.build;
    const likes = getLikes(b.id);
    const liked = state.liked.has(b.id);
    const reason = r.reasons[0] || (r.warnings[0] || t('genericGood'));
    const miss = r.missingRequired.length ? ` · ${escapeHtml(t('missing'))}: ${escapeHtml(r.missingRequired.map(id => buildItemName(r.build, id)).join(', '))}` : '';
    return `
      <div class="alt-item" data-build-id="${escapeAttr(b.id)}" data-class-key="${escapeAttr(classColorKey(b.class))}" data-subclass-key="${escapeAttr(subclassColorKey(b.subclass))}">
        <div class="alt-top">
          <div class="alt-main">
            <span class="alt-name">${escapeHtml(b.name)}</span>
            ${buildMetaHtml(b)}
            <span class="alt-reason">${escapeHtml(reason)}${miss}</span>
          </div>
          <span class="alt-meta-right">
            <span class="fit-badge small ${r.fit.cls}">${escapeHtml(r.fit.label)}</span>
            ${videoLinkHtml(b)}
            ${likeButtonHtml(b, liked, likes, true)}
          </span>
        </div>
      </div>`;
  }

  function labelStyle(style) {
    const es = ({ survivability: 'supervivencia', dps: 'DPS', adclear: 'ad-clear', support: 'soporte', balanced: 'balanceado', duel: 'duelo', neutral: 'juego neutral' })[style];
    const en = ({ survivability: 'survivability', dps: 'DPS', adclear: 'ad-clear', support: 'support', balanced: 'balanced', duel: 'duel', neutral: 'neutral game' })[style];
    return LANG === 'en' ? (en || style) : (es || style);
  }

  function labelClass(cls) {
    const m = {
      'Titán': { es: 'Titán', en: 'Titan' },
      'Cazador': { es: 'Cazador', en: 'Hunter' },
      'Hechicero': { es: 'Hechicero', en: 'Warlock' },
      'Cualquiera': { es: 'Cualquiera', en: 'Any' }
    };
    return (m[cls] && (LANG === 'en' ? m[cls].en : m[cls].es)) || cls || '';
  }
  function labelSubclass(s) {
    const m = {
      'Solar': { es: 'Solar', en: 'Solar' },
      'Arco': { es: 'Arco', en: 'Arc' },
      'Vacío': { es: 'Vacío', en: 'Void' },
      'Atadura': { es: 'Atadura', en: 'Strand' },
      'Estasis': { es: 'Estasis', en: 'Stasis' },
      'Prismática': { es: 'Prismática', en: 'Prismatic' },
      'A elección': { es: 'A elección', en: 'Any' },
      'Cualquiera': { es: 'Cualquiera', en: 'Any' }
    };
    return (m[s] && (LANG === 'en' ? m[s].en : m[s].es)) || s || '';
  }

  function formatTags(tags) {
    const labels = {
      pve: 'PvE', pvp: 'PvP', pvevp: 'PvE/PvP', endgame: 'endgame', champions: 'campeones',
      dps: 'DPS', adclear: 'ad-clear', support: 'soporte', survivability: 'supervivencia',
      team: 'equipo', solo_friendly: 'solo', density: 'muchos enemigos', invasion: 'invasión',
      duel: 'duelo', neutral: 'juego neutral', strand: 'atadura', void: 'vacío', solar: 'solar',
      arc: 'arco', stasis: 'estasis', match_game: 'escudos', control: 'control'
    };
    const labelsEn = {
      pve: 'PvE', pvp: 'PvP', pvevp: 'PvE/PvP', endgame: 'endgame', champions: 'champions',
      dps: 'DPS', adclear: 'ad-clear', support: 'support', survivability: 'survivability',
      team: 'team', solo_friendly: 'solo', density: 'high density', invasion: 'invasion',
      duel: 'duel', neutral: 'neutral game', strand: 'strand', void: 'void', solar: 'solar',
      arc: 'arc', stasis: 'stasis', match_game: 'shields', control: 'control'
    };
    const dict = LANG === 'en' ? labelsEn : labels;
    return tags.map(t => dict[t] || t).join(', ');
  }

  function renderViewTabs() {
    // Update tab labels to current language
    for (const tab of viewTabs) {
      const v = tab.dataset.view;
      if (v === 'recommended') tab.textContent = t('recommended');
      if (v === 'saved') tab.textContent = t('savedTab');
      if (v === 'popular') tab.textContent = t('popularTab');
      const active = v === state.view;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      if (active && recommendationsEl) recommendationsEl.setAttribute('aria-labelledby', tab.id || 'results-title');
    }
  }

  function buildShareUrl(id) {
    const url = new URL(location.origin + location.pathname);
    url.searchParams.set('build', id);
    url.searchParams.set('activity', state.activityId);
    if (state.variant) url.searchParams.set('variant', state.variant);
    const mods = [...state.selectedMods].join(',');
    if (mods) url.searchParams.set('mods', mods);
    if (state.classFilter && state.classFilter !== 'all') url.searchParams.set('class', state.classFilter);
    if (state.subclass && state.subclass !== 'all') url.searchParams.set('subclass', state.subclass);
    url.searchParams.set('lang', LANG);
    return url.toString();
  }

  function buildItemMeta(build, id) {
    if (!id) return null;
    return [...(build.requiredItems || []), ...(build.recommendedItems || [])].find(m => m.id === id) || null;
  }

  function buildItemHash(build, id) {
    const meta = buildItemMeta(build, id);
    if (meta && meta.hash) return meta.hash;
    const cat = itemById(id);
    return (cat && cat.hash) || 0;
  }

  // URL de DIM (app.destinyitemmanager.com/loadouts?loadout=<JSON>): es el
  // formato que DIM acepta en "Import Loadout" (pegar link). Los ítems sin
  // hash conocido no entran como ítems, pero quedan nombrados en las notas.
  function buildDimUrl(build) {
    const equipped = [];
    const seen = new Set();
    for (const e of (build.loadout || [])) {
      if (!e.id || seen.has(e.id)) continue;
      if (['Subclase', 'Mods', 'Stats'].includes(e.slot)) continue;
      const h = buildItemHash(build, e.id);
      if (!h) continue;
      equipped.push({ hash: h });
      seen.add(e.id);
    }
    for (const id of [...(build.required || []), ...(build.recommended || [])]) {
      if (seen.has(id)) continue;
      const h = buildItemHash(build, id);
      if (h) { equipped.push({ hash: h }); seen.add(id); }
    }
    const L = (es, en) => (LANG === 'en' ? en : es);
    const activity = getActivity();
    const actLine = `${L('Actividad', 'Activity')}: ${loc(activity.name)} / ${loc(activity.variants.find(v => sameVariant(variantValue(v), state.variant)) || state.variant)} · ${getSelectedModifierObjects().map(m => loc(m.label)).filter(Boolean).join(', ')}`;
    const counterLabels = { anti_barrier: L('anti-barrera', 'anti-barrier'), anti_overload: L('anti-sobrecarga', 'anti-overload'), anti_unstoppable: L('anti-imparable', 'anti-unstoppable'), shield_match: L('escudos iguales', 'match game') };
    const lines = [
      build.name,
      `${labelClass(build.class)} · ${labelSubclass(build.subclass)}`,
      '',
      `[${t('loadout')}]`,
      ...(build.loadout || []).map(e => `${labelSlot(e.slot)}: ${loadoutDisplayItem(build, e)}`)
    ];
    const keyNames = (build.required || []).map(id => buildItemName(build, id)).filter(Boolean);
    if (keyNames.length) lines.push('', `[${L('Equipo clave', 'Key gear')}]`, ...keyNames.map(n => `- ${n}`));
    if (build.counters && build.counters.length) lines.push('', `${L('Contadores', 'Counters')}: ${build.counters.map(c => counterLabels[c] || c).join(', ')}`);
    if (build.setBonus) lines.push('', `${t('setBonusWord')}: ${build.setBonus.name}${build.setBonus.pieces ? ` (${build.setBonus.pieces} ${t('piecesWord')})` : ''}${build.setBonus.description ? ` — ${build.setBonus.description}` : ''}`);
    lines.push('', actLine, buildShareUrl(build.id));
    const payload = {
      name: build.name,
      notes: lines.join('\n').slice(0, 1800),
      equipped,
      unequipped: [],
      lastUpdatedAt: Date.now()
    };
    const classType = { 'Titán': 0, 'Cazador': 1, 'Hechicero': 2 }[build.class];
    if (classType != null) payload.classType = classType;
    return `https://app.destinyitemmanager.com/loadouts?loadout=${encodeURIComponent(JSON.stringify(payload))}`;
  }

  // Copia texto al portapapeles con fallback para navegadores/contextos sin Clipboard API.
  function copyText(text) {
    return new Promise((resolve) => {
      const fallback = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          ta.remove();
          resolve(!!ok);
        } catch { resolve(false); }
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(() => resolve(true)).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  // "Copiar enlace" copia el enlace de DIM para importar la build en DIM.
  // El enlace público de esta web va dentro de las notas del loadout de DIM.
  function copyBuild(id) {
    const b = byId(allBuilds(), id);
    if (!b) return;
    const link = buildDimUrl(b);
    copyText(link).then((ok) => {
      setOauthStatus(ok ? t('copiedDim') : `${t('shareUnavailable')} ${link}`, !ok);
    });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function escapeAttr(str) { return escapeHtml(str).replace(/`/g, '&#96;'); }

  async function loadRealModifiers() {
    // El manifest se carga solo, con la API key del entorno del servidor.
    if (manifestAutoTried || !SERVER_CONFIG.apiKey) return;
    manifestAutoTried = true;
    try {
      const params = new URLSearchParams();
      params.set('lang', LANG);
      const res = await fetch(`/api/manifest/modifiers?${params.toString()}`);
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        const text = await res.text().catch(() => '');
        throw new Error(text && text.length < 120 ? text : `HTTP ${res.status}`);
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
      if (!Array.isArray(data.modifiers) || !data.modifiers.length) throw new Error(t('apiCouldNotLoad', 'empty'));

      // Los modificadores del manifest se guardan aparte: no sustituyen a los
      // chips curados ni se renderizan todos (antes eran ~350 y hacían clutter).
      MANIFEST_MODS = data.modifiers.map(m => ({
        id: `mf_${m.id}`,
        hash: m.id,
        label: m.name,
        tag: guessModTag(m.name),
        counters: guessCounters(m.name),
        icon: m.icon || ''
      }));

      const valid = new Set([...MODS.map(m => m.id), ...MANIFEST_MODS.map(m => m.id)]);
      state.selectedMods = new Set([...state.selectedMods].filter(id => valid.has(id)));
      state.modSearch = '';
      renderModifiers();
      recommend();
    } catch (err) {
      console.error(err);
    }
  }

  function guessModTag(name) {
    const n = normalize(name);
    if (n.includes('barrier') || n.includes('barrera') || n.includes('overload') || n.includes('sobrecarga') || n.includes('unstoppable') || n.includes('imparable')) return 'champions';
    if (n.includes('threat') || n.includes('amenaza')) return 'threat';
    if (n.includes('surge') || n.includes('sobrecarga de')) return 'surge';
    return 'other';
  }

  function guessCounters(name) {
    const n = normalize(name);
    const c = [];
    if (n.includes('barrier') || n.includes('barrera')) c.push('anti_barrier');
    if (n.includes('overload') || n.includes('sobrecarga') && !n.includes('de ')) c.push('anti_overload');
    if (n.includes('unstoppable') || n.includes('imparable')) c.push('anti_unstoppable');
    if (n.includes('arc') || n.includes('arco')) c.push('arc');
    if (n.includes('solar')) c.push('solar');
    if (n.includes('void') || n.includes('vacio')) c.push('void');
    if (n.includes('strand') || n.includes('atadura')) c.push('strand');
    if (n.includes('stasis') || n.includes('estasis')) c.push('stasis');
    if (n.includes('match game') || n.includes('juego igualado') || n.includes('shield')) c.push('shield_match');
    return c;
  }

  // ---------- Bungie OAuth / inventario real ----------
  function setOauthStatus(msg, isError = false) {
    if (!authStatus) return;
    if (authToastTimer) { clearTimeout(authToastTimer); authToastTimer = null; }
    authStatus.textContent = msg || '';
    authStatus.hidden = !msg;
    authStatus.classList.toggle('error', !!isError);
    // Toast sin salto de layout: los avisos no-error se cierran solos.
    if (msg && !isError) {
      authToastTimer = setTimeout(() => { authStatus.hidden = true; authToastTimer = null; }, 6000);
    }
  }

  // Login propio en la barra superior: botón de acceso o chip con el usuario.
  function updateAuthUI(data) {
    const connected = !!(data && data.connected);
    if (loginBtn) loginBtn.hidden = connected;
    if (userChip) userChip.hidden = !connected;
    if (userName) userName.textContent = connected ? (data.displayName || 'Guardian') : '';
  }

  function isLocalHttpOrigin() {
    return location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost');
  }

  // Muestra el aviso adecuado si la página no está en un origen válido para OAuth
  // (file://, HTTP local o HTTP no local). HTTPS (local o dominio propio) está permitido.
  // Devuelve true si OAuth está bloqueado.
  function notifyOauthProtocolBlock() {
    if (location.protocol === 'https:') return false;
    if (isLocalHttpOrigin()) {
      setOauthStatus(t('useHttps'), true);
      return true;
    }
    if (location.protocol === 'file:') {
      setOauthStatus(t('httpBlocked'), true);
      return true;
    }
    setOauthStatus(t('httpBlocked'), true);
    return true;
  }

  // ---------- Admin: visibilidad y autorización (sesión OAuth + allowlist del servidor) ----------
  function adminGateMessage(reason) {
    if (reason === 'forbidden') return t('adminGateForbidden');
    if (reason === 'error') return t('adminGateError');
    return t('adminGateReauth');
  }

  // Aplica el estado que devuelve /api/oauth/status (o null si falló la petición).
  // El botón Admin solo se muestra a sesiones OAuth activas cuyo membershipId
  // está en la allowlist del servidor; los endpoints admin validan lo mismo.
  function applyOAuthStatusToAdmin(data) {
    if (data && data.serverConfig && typeof data.serverConfig === 'object') {
      SERVER_CONFIG = { oauth: !!data.serverConfig.oauth, apiKey: !!data.serverConfig.apiKey };
    }
    const authorized = !!(data && data.connected && data.isAdmin);
    adminAuthorized = authorized;
    if (!data) adminGateReason = 'error';
    else if (!data.connected) adminGateReason = 'reauth';
    else if (!data.isAdmin) adminGateReason = 'forbidden';
    else adminGateReason = '';
    updateAuthUI(data);
    if (adminOpenBtn) adminOpenBtn.hidden = !authorized;
    if (adminGateText) adminGateText.textContent = adminGateMessage(adminGateReason);
    // Si el panel estaba abierto y la sesión dejó de ser de admin (p. ej. caducó
    // o se cerró sesión), volvemos a la pantalla de acceso del modal.
    if (!authorized && adminModal && !adminModal.hidden) {
      resetAdminForm();
      showAdminLogin();
    }
  }

  // Vuelve a consultar el estado OAuth/admin (p. ej. tras importar el perfil).
  async function refreshAdminAccess() {
    if (notifyOauthProtocolBlock()) { applyOAuthStatusToAdmin(null); return false; }
    try {
      const res = await fetch('/api/oauth/status');
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { applyOAuthStatusToAdmin(null); return false; }
      applyOAuthStatusToAdmin(data);
      return adminAuthorized;
    } catch {
      applyOAuthStatusToAdmin(null);
      return false;
    }
  }

  async function refreshOAuthStatus() {
    if (notifyOauthProtocolBlock()) {
      if (importBtn) importBtn.disabled = true;
      applyOAuthStatusToAdmin(null);
      return { connected: false, needsReauth: false, isAdmin: false };
    }
    try {
      const res = await fetch('/api/oauth/status');
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setOauthStatus(t('oauthStartFail', data.error || `HTTP ${res.status}`), true);
        if (importBtn) importBtn.disabled = true;
        applyOAuthStatusToAdmin(null);
        return null;
      }
      if (importBtn) importBtn.disabled = !data.connected;
      applyOAuthStatusToAdmin(data);
      if (data.connected) {
        setOauthStatus(t('oauthReady', data.displayName || 'Guardian'));
        migrateLocalLikes();
      } else {
        // Sin sesión activa no se conserva inventario importado en memoria.
        clearInventoryState();
        if (data.needsReauth) setOauthStatus(t('oauthExpired', data.displayName || 'Guardian'), true);
        else setOauthStatus('');
      }
      return data;
    } catch (err) {
      if (importBtn) importBtn.disabled = true;
      setOauthStatus(t('oauthStartFail', err.message || err), true);
      applyOAuthStatusToAdmin(null);
      return null;
    }
  }

  async function startOAuth(opts = {}) {
    const fail = (msg) => {
      setOauthStatus(msg, true);
      if (typeof opts.onError === 'function') opts.onError(msg);
    };
    if (notifyOauthProtocolBlock()) {
      if (typeof opts.onError === 'function') opts.onError(authStatus?.textContent || t('useHttps'));
      return;
    }
    // Las credenciales viven solo en el servidor; al navegador no llegan claves.
    setOauthStatus(t('oauthStarting'));
    try {
      const res = await fetch('/api/oauth/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId: '', apiKey: '', redirectUri: location.origin + '/oauth/callback' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || data?.error || `HTTP ${res.status}`);
      if (!data.authUrl) throw new Error('Missing authUrl');
      window.location.href = data.authUrl;
    } catch (err) {
      console.error(err);
      fail(t('oauthStartFail', err.message || err));
    }
  }

  function applyProfile(profile) {
    const prevHashes = new Set(state.inventory.map(it => String(it.hash)));
    const prevMembership = state.bungieProfile?.membershipId || null;
    // Respuesta real del servidor: { ok, account:{displayName,membershipType,membershipId}, characters, ownedItems }.
    // Se acepta también el formato plano antiguo { items, displayName, membershipId }.
    const rawItems = Array.isArray(profile?.ownedItems) ? profile.ownedItems
      : (Array.isArray(profile?.items) ? profile.items : []);
    const freshItems = rawItems.map(normalizeInventoryItem).filter(Boolean);
    const freshHashes = new Set(freshItems.map(it => String(it.hash)));
    const account = (profile && typeof profile.account === 'object' && profile.account) || {};
    const displayName = account.displayName || profile?.displayName || 'Guardian';
    const membershipId = account.membershipId || profile?.membershipId || null;
    const membershipType = account.membershipType ?? profile?.membershipType ?? null;

    let nextSelected;
    if (prevHashes.size === 0 || (prevMembership && membershipId && prevMembership !== membershipId)) {
      nextSelected = new Set();
      for (const it of freshItems) { if (catalogItemForInventoryItem(it)) nextSelected.add(String(it.hash)); }
    } else {
      nextSelected = new Set([...state.selected].filter(h => freshHashes.has(h)));
      for (const it of freshItems) {
        const h = String(it.hash);
        if (!prevHashes.has(h) && catalogItemForInventoryItem(it)) nextSelected.add(h);
      }
    }

    state.inventory = freshItems;
    state.selected = nextSelected;
    recomputeOwned();
    state.bungieProfile = {
      displayName,
      membershipId,
      membershipType,
      lastImport: Date.now(),
      characters: (profile?.characters || []).length,
      totalItems: freshItems.length
    };
    renderInventory();
    updateInventoryMeta();
    recommend();
    saveState();
  }

  function setImportProgress(msg) {
    if (!importProgress) return;
    importProgress.textContent = msg || '';
    importProgress.hidden = !msg;
  }

  function setInventoryImporting(on) {
    if (inventoryEl) inventoryEl.classList.toggle('is-importing', !!on);
    const btn = inventoryEl ? inventoryEl.querySelector('[data-import-now]') : null;
    if (btn) btn.disabled = !!on;
  }

  async function importInventory() {
    if (notifyOauthProtocolBlock()) return;
    setOauthStatus(t('importing'));
    if (importBtn) importBtn.disabled = true;
    setImportProgress(t('importing'));
    setInventoryImporting(true);
    if (!state.inventory.length && inventoryEl) {
      inventoryEl.innerHTML = '<div class="inv-skeleton" aria-hidden="true"></div>'.repeat(3);
    }
    if (importSlowTimer) clearTimeout(importSlowTimer);
    importSlowTimer = setTimeout(() => setImportProgress(t('importingSlow')), 8000);
    let imported = false;
    let needsReauth = false;
    try {
      const params = new URLSearchParams();
      params.set('lang', LANG);
      const res = await fetch(`/api/profile?${params.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401 || data?.error === 'reauth' || data?.needsReauth) {
          needsReauth = true;
          const name = state.bungieProfile?.displayName || data?.displayName || '';
          // La sesión de Bungie ya no es válida: no conservar inventario importado
          // y volver la barra superior al estado desconectado.
          clearInventoryState();
          applyOAuthStatusToAdmin({ connected: false, needsReauth: true, isAdmin: false, displayName: name });
          setOauthStatus(name ? t('oauthRevoked', name) : t('oauthExpired', 'Bungie'), true);
          if (importBtn) importBtn.disabled = true;
          return;
        }
        throw new Error(data?.message || data?.error || `HTTP ${res.status}`);
      }
      applyProfile(data);
      imported = true;
      // La sesión sigue activa: permitir reimportar si el inventario cambió.
      if (importBtn) importBtn.disabled = false;
      const name = data?.account?.displayName || data?.displayName || state.bungieProfile?.displayName || 'Guardian';
      setOauthStatus(t('oauthOk', name, state.inventory.length || data?.ownedItems?.length || 0));
      migrateLocalLikes();
      // El perfil pudo resolver la cuenta de Bungie y aplicar el bootstrap de admin.
      refreshAdminAccess().catch(() => {});
    } catch (err) {
      console.error(err);
      setOauthStatus(t('oauthFail', err.message || err), true);
    } finally {
      if (importSlowTimer) { clearTimeout(importSlowTimer); importSlowTimer = null; }
      setImportProgress(null);
      setInventoryImporting(false);
      if (!imported) renderInventory();
      // Si Bungie rechazó el token (401) no refrescamos el estado: /status podría
      // seguir diciendo "conectado" y pisar el aviso de reautorización.
      if (!imported && !needsReauth) refreshOAuthStatus().catch(() => {});
    }
  }

  // El inventario importado y el perfil de Bungie son datos de la sesión: al
  // cerrarse o invalidarse la sesión se descartan de la memoria y de la UI.
  function clearInventoryState() {
    const hadInventory = state.inventory.length > 0 || !!state.bungieProfile || state.selected.size > 0;
    state.bungieProfile = null;
    state.inventory = [];
    state.selected = new Set();
    state.owned = new Set(INVENTORY_ITEMS.map(i => i.id));
    state.invQuery = '';
    state.invFilter = 'all';
    if (inventorySearch) inventorySearch.value = '';
    if (!hadInventory) return;
    renderInventory();
    updateInventoryMeta();
    recommend();
  }

  async function disconnectOAuth() {
    try { await fetch('/api/oauth/logout', { method: 'POST' }); } catch {}
    clearInventoryState();
    renderInventory();
    updateInventoryMeta();
    recommend();
    if (importBtn) importBtn.disabled = true;
    setOauthStatus(t('disconnected'));
    // Al cerrar la sesión OAuth también se oculta el acceso de admin.
    applyOAuthStatusToAdmin({ connected: false, isAdmin: false });
  }

  // ---- UI wiring ----
  function applyLangToStaticUI() {
    // Set document lang
    document.documentElement.lang = LANG;
    const setMeta = (attr, key, val) => {
      const el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (el) el.setAttribute('content', val);
    };
    document.title = t('pageTitle');
    setMeta('name', 'description', t('metaDescription'));
    setMeta('property', 'og:title', t('ogTitle'));
    setMeta('property', 'og:description', t('ogDescription'));
    setMeta('property', 'og:image:alt', t('ogImageAlt'));
    setMeta('property', 'og:locale', LANG === 'en' ? 'en_US' : LANG === 'es-es' ? 'es_ES' : 'es_MX');
    setMeta('name', 'twitter:title', t('ogTitle'));
    setMeta('name', 'twitter:description', t('twitterDescription'));
    // Update visible static labels/buttons in the DOM (keeps HTML mostly intact but correct for EN)
    const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    const setLabelFor = (id, val) => { const el = document.querySelector(`label[for="${id}"]`); if (el) el.textContent = val; };
    const setOption = (sel, value, text) => { const el = document.querySelector(`${sel} option[value="${value}"]`); if (el) el.textContent = text; };

    // Topbar
    setText('.kicker', 'Destiny 2');
    for (const flag of langFlags) {
      const active = flag.dataset.lang === LANG;
      flag.classList.toggle('is-active', active);
      flag.setAttribute('aria-pressed', String(active));
    }
    setText('#config-title', LANG==='en' ? 'Activity' : 'Actividad');
    setText('#results-title', LANG==='en' ? 'Builds' : 'Builds');

    setLabelFor('activitySearch', LANG==='en' ? 'Search activity' : 'Buscar actividad');
    const as = $('activitySearch'); if (as) as.placeholder = (LANG==='en' ? 'E.g. nightfall, raid, crucible...' : 'Ej. ocaso, raid, crisol...');
    setLabelFor('activitySelect', LANG==='en' ? 'Activity' : 'Actividad');
    setLabelFor('activitySelectMini', LANG==='en' ? 'Activity' : 'Actividad');
    setLabelFor('variantSelect', LANG==='en' ? 'Variant' : 'Variante');
    setLabelFor('styleSelect', LANG==='en' ? 'Priority' : 'Prioridad');
    setOption('#styleSelect','balanced', LANG==='en'?'Balanced':'Balanceado');
    setOption('#styleSelect','survivability', LANG==='en'?'Survivability':'Supervivencia');
    setOption('#styleSelect','dps', LANG==='en'?'Damage (DPS)':'Daño (DPS)');
    setOption('#styleSelect','adclear', LANG==='en'?'Ad-clear':'Ad-clear');
    setOption('#styleSelect','support', LANG==='en'?'Support':'Soporte');
    setLabelFor('classSelect', LANG==='en' ? 'Class' : 'Clase');
    setOption('#classSelect','all', t('any'));
    setOption('#classSelect','Titán', LANG==='en' ? 'Titan' : 'Titán');
    setOption('#classSelect','Cazador', LANG==='en' ? 'Hunter' : 'Cazador');
    setOption('#classSelect','Hechicero', LANG==='en' ? 'Warlock' : 'Hechicero');
    setLabelFor('subclassSelect', LANG==='en' ? 'Subclass' : 'Subclase');
    setOption('#subclassSelect','all', t('any'));
    setOption('#subclassSelect','Solar', LANG==='en'?'Solar':'Solar');
    setOption('#subclassSelect','Arco', LANG==='en'?'Arc':'Arco');
    setOption('#subclassSelect','Vacío', LANG==='en'?'Void':'Vacío');
    setOption('#subclassSelect','Atadura', LANG==='en'?'Strand':'Atadura');
    setOption('#subclassSelect','Estasis', LANG==='en'?'Stasis':'Estasis');
    setOption('#subclassSelect','Prismática', LANG==='en'?'Prismatic':'Prismática');

    setText('#mods-label', t('mods'));
    if (resetModsBtn) resetModsBtn.textContent = (LANG==='en' ? 'Reset mods' : 'Restablecer mods');
    if (resetBtn) resetBtn.textContent = (LANG==='en' ? 'Reset all' : 'Restablecer todo');

    // Inventory disclosure
    const discTitles = document.querySelectorAll('.disclosure-title');
    if (discTitles[0]) discTitles[0].textContent = (LANG==='en' ? 'Your inventory' : 'Tu inventario');
    const discMetas = document.querySelectorAll('.disclosure-meta');
    discMetas.forEach(m => { if (m.textContent.trim()) m.textContent = t('metaOptional'); });
    if (inventoryHelp) inventoryHelp.textContent = (LANG==='en'
      ? 'Search your real inventory and select what you want considered for builds. Log in with Bungie (top right) to import it (read-only).'
      : 'Busca en tu inventario real y selecciona lo que quieres tener en cuenta para las builds. Inicia sesión con Bungie (arriba a la derecha) para importarlo (solo lectura).');
    if (inventorySearch) inventorySearch.placeholder = (LANG==='en' ? 'Search weapon, exotic or armor…' : 'Buscar arma, exótico o armadura…');

    // Login propio (barra superior) e importar inventario
    if (loginBtn) loginBtn.textContent = t('login');
    if (logoutBtn) logoutBtn.textContent = t('logout');
    if (importBtn) importBtn.textContent = (LANG==='en' ? 'Import inventory' : 'Importar inventario');

    // Landing "Briefing de asalto" + dossier de vista previa + footer
    setText('#landingKicker', t('landingKicker'));
    setText('#landingTitle1', t('landingTitle1'));
    setText('#landingTitle2', t('landingTitle2'));
    setText('#landingTitle3', t('landingTitle3'));
    setText('#landingLead', t('landingLead'));
    setText('#landingCtaLabel', t('landingCta'));
    setText('#landingCtaLabel2', t('handoffCta'));
    setText('#landingHow', t('landingHow'));
    setText('#landingTrust', t('landingTrust'));
    setText('#step1Title', t('step1Title'));
    setText('#step1Body', t('step1Body'));
    setText('#step2Title', t('step2Title'));
    setText('#step2Body', t('step2Body'));
    setText('#step3Title', t('step3Title'));
    setText('#step3Body', t('step3Body'));
    setText('#introConnectBtn', t('landingConnect'));
    setText('#handoffText', t('handoffText'));
    setText('#pvTag', t('pvTag'));
    setText('#pvActivity', t('pvActivity'));
    setText('#pvMods', t('pvMods'));
    setText('#pvStatus', t('pvStatus'));
    setText('#pvTitle', t('pvTitle'));
    // #pvMeta ahora es el grupo de iconos de clase y subclase: se traduce su etiqueta accesible.
    const pvMeta = document.getElementById('pvMeta');
    if (pvMeta) {
      pvMeta.setAttribute('aria-label', t('pvMeta'));
      pvMeta.setAttribute('title', t('pvMeta'));
    }
    setText('#pvLoadoutLabel', t('pvLoadoutLabel'));
    setText('#pvItem1', t('pvItem1'));
    setText('#pvItemSlot1', t('pvItemSlot1'));
    setText('#pvItem2', t('pvItem2'));
    setText('#pvItemSlot2', t('pvItemSlot2'));
    setText('#pvChecklistLabel', t('pvChecklistLabel'));
    setText('#pvCheck1', t('pvCheck1'));
    setText('#pvCheck2', t('pvCheck2'));
    setText('#pvCheck3', t('pvCheck3'));
    setText('#pvDim', t('pvDim'));
    setText('#pvCopy', t('pvCopy'));
    setText('#previewCaption', t('pvCaption'));
    const landingStepsList = document.getElementById('landingSteps');
    if (landingStepsList) landingStepsList.setAttribute('aria-label', t('landingHow'));
    setText('#footerNote', t('footerNote'));
    setText('#footerDim', t('footerDim'));
    setText('#footerIssues', t('footerIssues'));

    const safety = document.querySelector('.safety-note');
    if (safety) safety.textContent = (LANG==='en' ? 'Manual selection, no game memory reading.' : 'Selección manual, sin leer memoria del juego.');

    // Admin modal
    if (adminOpenBtn) adminOpenBtn.textContent = t('adminBtn');
    setText('#adminKicker', 'Admin');
    setText('#adminTitle', t('adminTitle'));
    if (adminCloseBtn) adminCloseBtn.setAttribute('aria-label', t('adminClose'));
    if (adminGateText) adminGateText.textContent = adminGateMessage(adminGateReason);
    if (adminGateHint) adminGateHint.textContent = t('adminGateHint');
    if (adminConnectBtn) adminConnectBtn.textContent = t('adminConnect');
    if (adminRetryBtn) adminRetryBtn.textContent = t('adminRetry');
    setText('#adminSessionLabel', t('adminSession'));
    if (adminLogoutBtn) adminLogoutBtn.textContent = t('adminLogout');
    setText('#abNameLabel', t('adminName'));
    setText('#abAuthorLabel', t('adminAuthor'));
    if (abAuthor) abAuthor.placeholder = t('adminAuthorPlaceholder');
    setText('#abClassLabel', t('adminClass'));
    setText('#abSubclassLabel', t('adminSubclass'));
    setOption('#abClass', 'Cualquiera', t('any'));
    setOption('#abClass', 'Titán', LANG==='en' ? 'Titan' : 'Titán');
    setOption('#abClass', 'Cazador', LANG==='en' ? 'Hunter' : 'Cazador');
    setOption('#abClass', 'Hechicero', LANG==='en' ? 'Warlock' : 'Hechicero');
    setOption('#abSubclass', 'A elección', LANG==='en' ? 'Any' : 'A elección');
    setOption('#abSubclass', 'Solar', 'Solar');
    setOption('#abSubclass', 'Arco', LANG==='en' ? 'Arc' : 'Arco');
    setOption('#abSubclass', 'Vacío', LANG==='en' ? 'Void' : 'Vacío');
    setOption('#abSubclass', 'Atadura', LANG==='en' ? 'Strand' : 'Atadura');
    setOption('#abSubclass', 'Estasis', LANG==='en' ? 'Stasis' : 'Estasis');
    setOption('#abSubclass', 'Prismática', LANG==='en' ? 'Prismatic' : 'Prismática');
    setText('#abFocusLegend', t('adminFocus'));
    setText('#abTagsLegend', t('adminTags'));
    setText('#abCountersLegend', t('adminCounters'));
    setText('#abRequiredLegend', t('adminRequired'));
    setText('#abRequiredHint', t('adminRequiredHint'));
    setText('#abRecommendedLegend', t('adminRecommended'));
    setText('#abRecommendedHint', t('adminRecommendedHint'));
    setText('#abLoadoutLabel', t('adminLoadout'));
    if (abAddRow) abAddRow.textContent = t('adminAddRow');
    setText('#abWhyLabel', t('adminWhy'));
    if (abWhy) abWhy.placeholder = t('adminWhyPlaceholder');
    setText('#abSetNameLabel', t('adminSetName'));
    setText('#abSetPiecesLabel', t('adminSetPieces'));
    setOption('#abSetPieces', '2', `2 ${t('piecesWord')}`);
    setOption('#abSetPieces', '4', `4 ${t('piecesWord')}`);
    setText('#abSetTextLabel', t('adminSetText'));
    if (abSetText) abSetText.placeholder = t('adminSetTextPlaceholder');
    setText('#abVideoLabel', t('adminVideo'));
    if (abVideo) abVideo.placeholder = t('adminVideoPlaceholder');
    if (abSubmit) abSubmit.textContent = adminEditingId ? t('adminSave') : t('adminPublish');
    if (abCancelEdit) abCancelEdit.textContent = t('adminCancelEdit');
    setText('#abListTitle', t('adminListTitle'));
    if (abRequiredSearch) abRequiredSearch.placeholder = t('adminItemSearchPlaceholder');
    if (abRecommendedSearch) abRecommendedSearch.placeholder = t('adminItemSearchPlaceholder');
    if (abSetName) abSetName.placeholder = t('adminSetNamePlaceholder');
    setLabelFor('inventorySearch', LANG === 'en' ? 'Search your inventory' : 'Buscar en tu inventario');
    if (inventoryFilters) inventoryFilters.setAttribute('aria-label', LANG === 'en' ? 'Filter inventory by type' : 'Filtrar inventario por tipo');
    const viewTabsEl = document.querySelector('.view-tabs');
    if (viewTabsEl) viewTabsEl.setAttribute('aria-label', LANG === 'en' ? 'View' : 'Vista');
  }

  // Events
  inventoryEl?.addEventListener('click', (e) => {
    const importNow = e.target.closest('[data-import-now]');
    if (importNow) { e.preventDefault(); importInventory(); return; }
    const openOauth = e.target.closest('[data-open-oauth]');
    if (openOauth) { e.preventDefault(); startOAuth(); return; }
  });

  inventoryEl?.addEventListener('error', (e) => {
    const img = e.target.closest('.inv-thumb');
    if (img) img.remove();
  }, true);

  inventoryEl?.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-inv-hash]');
    if (!cb) return;
    const hash = String(cb.dataset.invHash || '');
    if (!hash) return;
    if (cb.checked) state.selected.add(hash); else state.selected.delete(hash);
    cb.closest('.inv-item')?.classList.toggle('selected', cb.checked);
    recomputeOwned();
    renderInventorySummary(getFilteredInventory().length, Math.min(getFilteredInventory().length, MAX_INV_ROWS));
    recommend();
  });

  inventorySearch?.addEventListener('input', () => {
    state.invQuery = inventorySearch.value || '';
    renderInventoryList();
  });

  inventoryFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inv-filter]');
    if (!btn) return;
    state.invFilter = btn.dataset.invFilter || 'all';
    renderInventoryFilters();
    renderInventoryList();
  });

  activitySearch.addEventListener('input', () => {
    state.activityQuery = activitySearch.value;
    renderActivityOptions();
    renderVariantOptions();
    recommend();
  });

  function onActivitySelectChange(value) {
    state.activityId = value;
    const activity = getActivity();
    state.variant = variantValue(activity.variants[0]);
    state.selectedMods = new Set(activity.defaultModifiers);
    activitySelect.value = state.activityId;
    if (activitySelectMini) activitySelectMini.value = state.activityId;
    renderVariantOptions();
    renderModifiers();
    recommend();
  }

  activitySelect.addEventListener('change', () => onActivitySelectChange(activitySelect.value));
  if (activitySelectMini) activitySelectMini.addEventListener('change', () => onActivitySelectChange(activitySelectMini.value));

  variantSelect.addEventListener('change', () => { state.variant = variantSelect.value; recommend(); });
  styleSelect.addEventListener('change', () => { state.style = styleSelect.value; recommend(); });
  classSelect.addEventListener('change', () => { state.classFilter = classSelect.value; recommend(); });
  subclassSelect.addEventListener('change', () => { state.subclass = subclassSelect.value; recommend(); });

  modifiersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mod]');
    if (!btn) return;
    const id = btn.dataset.mod;
    if (state.selectedMods.has(id)) state.selectedMods.delete(id); else state.selectedMods.add(id);
    renderModifiers();
    recommend();
  });

  modOptionsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-mod]');
    if (!btn) return;
    const id = btn.dataset.addMod;
    if (!id || !getModById(id)) return;
    state.selectedMods.add(id);
    state.modSearch = '';
    if (modSearchInput) modSearchInput.value = '';
    renderModifiers();
    recommend();
  });

  modSearchInput?.addEventListener('input', () => {
    state.modSearch = modSearchInput.value || '';
    renderModOptions();
  });


  recommendationsEl.addEventListener('click', (e) => {
    const likeBtn = e.target.closest('[data-like]');
    if (likeBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = likeBtn.dataset.like;
      const nowLiked = !state.liked.has(id);
      if (nowLiked) state.liked.add(id); else state.liked.delete(id);
      syncLikeToServer(id, nowLiked);
      recommend();
      return;
    }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyBuild(copyBtn.dataset.copy);
      return;
    }
    if (e.target.closest('[data-clear-shared]')) {
      clearSharedMode();
      recommend();
      return;
    }
    const alt = e.target.closest('[data-focus-build]');
    if (alt) {
      const card = recommendationsEl.querySelector(`[data-build-id="${CSS.escape(alt.dataset.focusBuild)}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  viewTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      clearSharedMode();
      state.view = tab.dataset.view;
      recommend();
    });
    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % viewTabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + viewTabs.length) % viewTabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = viewTabs.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      viewTabs[nextIndex].focus();
      viewTabs[nextIndex].click();
    });
  });

  resetBtn.addEventListener('click', () => {
    clearSharedMode();
    state.activityId = ACTIVITIES[0].id;
    state.activityQuery = '';
    state.variant = variantValue(ACTIVITIES[0].variants[0]);
    state.selectedMods = new Set(ACTIVITIES[0].defaultModifiers);
    state.style = 'balanced';
    state.classFilter = 'all';
    state.subclass = 'all';
    state.compact = true;
    applyCompact();
    state.view = 'recommended';
    activitySearch.value = '';
    renderActivityOptions();
    renderVariantOptions();
    renderModifiers();
    renderInventory();
    styleSelect.value = state.style;
    classSelect.value = state.classFilter;
    subclassSelect.value = state.subclass;
    recommend();
  });

  resetModsBtn.addEventListener('click', () => {
    state.selectedMods = new Set(getActivity().defaultModifiers);
    renderModifiers();
    recommend();
  });

  function prefersReducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  }

  function enterApp(openLogin = false) {
    if (openLogin) { startOAuth(); return; }
    const app = document.getElementById('app');
    const reduce = prefersReducedMotion();
    // En móvil la barra superior queda fija: el advisor se alinea justo debajo
    // para no dejar un resto cortado de la landing sobre la app.
    let narrow = false;
    try { narrow = window.matchMedia('(max-width: 980px)').matches; } catch {}
    if (app) {
      let targetY = app.getBoundingClientRect().top + window.scrollY;
      if (narrow) {
        const bar = document.querySelector('.topbar');
        const barH = bar ? bar.getBoundingClientRect().height : 0;
        targetY = Math.max(0, targetY - barH - 8);
      }
      window.scrollTo({ top: targetY, behavior: reduce ? 'auto' : 'smooth' });
    }
    // En móvil los resultados (con el selector de actividad espejo) van arriba
    // y los controles quedan debajo: el foco acompaña lo que se ve en pantalla.
    const target = narrow ? document.getElementById('activitySelectMini') : document.getElementById('activitySelect');
    if (target) setTimeout(() => target.focus({ preventScroll: true }), reduce ? 0 : 480);
  }

  function applyCompact() {
    if (appEl) appEl.classList.toggle('compact', true);
  }

  // Cambio de idioma en sitio (sin recargar la página): re-render en el nuevo
  // LANG conservando estado vivo (checks del admin, selección, scroll).
  function setLanguage(v) {
    if (!v || v === LANG) return;
    LANG = v;
    try {
      localStorage.setItem('d2-lang', v);
      const u = new URL(location.href);
      u.searchParams.set('lang', v);
      history.replaceState({}, '', u.toString());
    } catch { /* ignore */ }
    const savedChecks = {
      abFocus: checkedValues('abFocus'),
      abTags: checkedValues('abTags'),
      abCounters: checkedValues('abCounters')
    };
    applyLangToStaticUI();
    renderActivityOptions();
    renderVariantOptions();
    renderModifiers();
    refreshInventoryItemNames();
    renderInventory();
    updateInventoryMeta();
    renderAdminChoices();
    setCheckedValues('abFocus', savedChecks.abFocus);
    setCheckedValues('abTags', savedChecks.abTags);
    setCheckedValues('abCounters', savedChecks.abCounters);
    syncItemPickers();
    renderAdminList();
    recommend();
    manifestAutoTried = false;
    loadRealModifiers();
    refreshOAuthStatus().catch(() => {});
  }

  // Login propio + importar inventario (las credenciales viven en el servidor)
  for (const flag of langFlags) {
    flag.addEventListener('click', () => setLanguage(flag.dataset.lang));
  }
  if (loginBtn) loginBtn.addEventListener('click', () => startOAuth());
  const introEnterBtn = $('introEnterBtn');
  const introEnterBtn2 = $('introEnterBtn2');
  const introConnectBtn = $('introConnectBtn');
  if (introEnterBtn) introEnterBtn.addEventListener('click', () => enterApp(false));
  if (introEnterBtn2) introEnterBtn2.addEventListener('click', () => enterApp(false));
  if (introConnectBtn) introConnectBtn.addEventListener('click', () => enterApp(true));
  if (logoutBtn) logoutBtn.addEventListener('click', disconnectOAuth);
  if (importBtn) importBtn.addEventListener('click', importInventory);

  // ---- Admin: publicar builds (sesión OAuth por cookie + allowlist del servidor) ----
  // No hay clave en el navegador: la cookie HttpOnly d2_sid identifica la sesión de
  // Bungie y el servidor comprueba que su membershipId esté en la allowlist.
  function setAdminStatus(el, msg, isError) {
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-error', !!isError);
  }

  function normalizeAdminBuildClient(b) {
    return {
      ...b,
      focus: Array.isArray(b.focus) ? b.focus : [],
      tags: Array.isArray(b.tags) ? b.tags : [],
      counters: Array.isArray(b.counters) ? b.counters : [],
      required: Array.isArray(b.required) ? b.required : [],
      recommended: Array.isArray(b.recommended) ? b.recommended : [],
      loadout: Array.isArray(b.loadout) ? b.loadout : [],
      why: Array.isArray(b.why) ? b.why : []
    };
  }

  async function fetchAdminBuilds() {
    try {
      const res = await fetch('/api/builds', { headers: { accept: 'application/json' } });
      if (!res.ok) return false;
      const data = await res.json();
      if (!data || !Array.isArray(data.builds)) return false;
      ADMIN_BUILDS = data.builds
        .filter(b => b && typeof b === 'object' && typeof b.id === 'string' && typeof b.name === 'string')
        .map(normalizeAdminBuildClient);
      if (data.likeCounts && typeof data.likeCounts === 'object' && !Array.isArray(data.likeCounts)) {
        SERVER_LIKE_COUNTS = {};
        for (const [id, n] of Object.entries(data.likeCounts)) {
          const num = Number(n);
          if (typeof id === 'string' && id && Number.isFinite(num) && num >= 0) SERVER_LIKE_COUNTS[id] = Math.floor(num);
        }
        SYNCED_LIKES.clear();
        if (Array.isArray(data.likedIds)) {
          for (const id of data.likedIds) {
            if (typeof id === 'string' && id) { state.liked.add(id); SYNCED_LIKES.add(id); }
          }
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  function reconcileBuildRefs() {
    const ids = new Set(allBuilds().map(b => b.id));
    state.liked = new Set([...state.liked].filter(id => ids.has(id)));
    if (state.sharedBuildId && !ids.has(state.sharedBuildId)) state.sharedBuildId = null;
  }

  function upsertAdminBuildLocal(build) {
    if (!build || !build.id) return;
    const clean = normalizeAdminBuildClient(build);
    const idx = ADMIN_BUILDS.findIndex(b => b.id === clean.id);
    if (idx === -1) ADMIN_BUILDS.push(clean);
    else ADMIN_BUILDS[idx] = clean;
  }

  async function loadPublishedBuilds() {
    const ok = await fetchAdminBuilds();
    if (!ok) return;
    reconcileBuildRefs();
    // Un enlace compartido puede apuntar a una build publicada por admin.
    try {
      const url = new URL(location.href);
      const sid = url.searchParams.get('build');
      if (sid && byId(ADMIN_BUILDS, sid)) {
        state.sharedBuildId = sid;
        state.view = 'recommended';
      }
    } catch { /* ignore */ }
    renderAdminList();
    recommend();
  }

  function adminChoiceHtml(name, value, label) {
    return `<label class="admin-check"><input type="checkbox" name="${escapeAttr(name)}" value="${escapeAttr(value)}" /><span>${escapeHtml(label)}</span></label>`;
  }

  function renderAdminChoices() {
    if (!adminBuildForm || !abFocusChecks) return;
    const focus = ['survivability', 'dps', 'adclear', 'support', 'balanced', 'duel', 'neutral'];
    const tags = [
      'pve', 'pvp', 'pvevp', 'endgame', 'champions', 'team', 'solo_friendly', 'density', 'casual',
      'dps', 'adclear', 'support', 'survivability', 'strand', 'void', 'solar', 'arc', 'stasis',
      'prismatic', 'invasion', 'duel', 'neutral', 'control', 'match_game'
    ];
    const counters = [
      ['anti_barrier', LANG === 'en' ? 'Anti-barrier' : 'Anti-barrera'],
      ['anti_overload', LANG === 'en' ? 'Anti-overload' : 'Anti-sobrecarga'],
      ['anti_unstoppable', LANG === 'en' ? 'Anti-unstoppable' : 'Anti-imparable'],
      ['shield_match', LANG === 'en' ? 'Shields' : 'Escudos']
    ];
    abFocusChecks.innerHTML = focus.map(v => adminChoiceHtml('abFocus', v, labelStyle(v))).join('');
    abTagsChecks.innerHTML = tags.map(v => adminChoiceHtml('abTags', v, formatTags([v]))).join('');
    abCountersChecks.innerHTML = counters.map(([v, l]) => adminChoiceHtml('abCounters', v, l)).join('');
  }

  function checkedValues(name) {
    if (!adminBuildForm) return [];
    return Array.from(adminBuildForm.querySelectorAll(`input[name="${name}"]:checked`)).map(el => el.value);
  }

  function setCheckedValues(name, values) {
    if (!adminBuildForm) return;
    const set = new Set(values || []);
    adminBuildForm.querySelectorAll(`input[name="${name}"]`).forEach(cb => { cb.checked = set.has(cb.value); });
  }

  // Pickers de equipo clave/recomendado: buscador sobre catálogo curado +
  // catálogo completo del manifest (/api/admin/catalog), con chips seleccionados.
  const adminPickerState = {
    required: { selected: new Map(), results: [], timer: null, seq: 0 },
    recommended: { selected: new Map(), results: [], timer: null, seq: 0 }
  };
  const adminPickerEls = {
    required: { search: abRequiredSearch, results: abRequiredResults, selected: abRequiredSelected },
    recommended: { search: abRecommendedSearch, results: abRecommendedResults, selected: abRecommendedSelected }
  };

  function curatedPickerItem(it) {
    const meta = [it.class ? labelClass(it.class) : labelSlot(it.type === 'exotic' ? 'Exótico' : 'Arma')];
    for (const tag of (it.tags || []).slice(0, 2)) meta.push(formatTags([tag]));
    const nameEs = (it.name && typeof it.name === 'object' ? it.name.es : it.name) || it.bungieName || '';
    const nameMx = (it.name && typeof it.name === 'object' ? it.name.mx : '') || nameEs;
    const nameEn = (it.name && typeof it.name === 'object' ? it.name.en : '') || it.bungieName || nameEs;
    return {
      id: it.id,
      name: catalogDisplayName(it),
      nameEs,
      nameMx,
      nameEn,
      icon: it.icon || '',
      hash: it.hash || null,
      metaText: meta.filter(Boolean).join(' · ')
    };
  }

  function normalizePickerItem(raw) {
    if (!raw || typeof raw !== 'object' || !raw.id) return null;
    const nameEs = String(raw.nameEs || raw.name || raw.nameEn || '').trim();
    const nameMx = String(raw.nameMx || nameEs).trim();
    const nameEn = String(raw.nameEn || nameEs).trim();
    if (!nameEs && !nameEn) return null;
    const bits = [];
    if (raw.tierType) bits.push(tierLabel(raw));
    bits.push(raw.itemType === 2 ? (LANG === 'en' ? 'Armor' : 'Armadura') : (LANG === 'en' ? 'Weapon' : 'Arma'));
    const cls = classLabel(raw.classType);
    if (cls) bits.push(cls);
    return {
      id: String(raw.id),
      name: String(LANG === 'en' ? (nameEn || nameEs) : LANG === 'es-mx' ? (nameMx || nameEs) : (nameEs || nameEn)),
      nameEn,
      nameEs,
      nameMx,
      icon: String(raw.icon || ''),
      hash: raw.hash != null ? String(raw.hash) : null,
      itemType: raw.itemType,
      tierType: raw.tierType,
      tierTypeName: raw.tierTypeName || '',
      classType: raw.classType,
      metaText: bits.filter(Boolean).join(' · ')
    };
  }

  function pickerDisplayName(it) {
    const cat = itemById(it.id);
    if (cat) return catalogDisplayName(cat);
    return LANG === 'en'
      ? (it.nameEn || it.nameEs || it.name)
      : LANG === 'es-mx'
        ? (it.nameMx || it.nameEs || it.name)
        : (it.nameEs || it.name || it.nameEn);
  }

  function renderPickerResults(kind) {
    const st = adminPickerState[kind];
    const els = adminPickerEls[kind];
    if (!els.results) return;
    if (!st.results.length) { els.results.hidden = true; els.results.innerHTML = ''; return; }
    els.results.hidden = false;
    els.results.innerHTML = st.results.map(it => {
      const disabled = st.selected.has(it.id) || (kind === 'recommended' && adminPickerState.required.selected.has(it.id));
      const icon = it.icon
        ? `<img class="admin-picker-icon" src="${escapeAttr(it.icon)}" alt="" loading="lazy">`
        : `<span class="admin-picker-icon admin-picker-icon--empty" aria-hidden="true">◆</span>`;
      return `<button type="button" class="admin-picker-result${disabled ? ' is-disabled' : ''}" data-picker-add="${kind}" data-item-id="${escapeAttr(it.id)}" ${disabled ? 'disabled' : ''}>${icon}<span class="admin-picker-main"><span class="admin-picker-name">${escapeHtml(pickerDisplayName(it))}</span><span class="admin-picker-meta">${escapeHtml(it.metaText || '')}</span></span></button>`;
    }).join('');
  }

  function renderPickerSelected(kind) {
    const st = adminPickerState[kind];
    const els = adminPickerEls[kind];
    if (!els.selected) return;
    els.selected.innerHTML = [...st.selected.values()].map(it => {
      const icon = it.icon ? `<img src="${escapeAttr(it.icon)}" alt="" loading="lazy">` : '';
      const displayName = pickerDisplayName(it);
      return `<span class="admin-picker-chip">${icon}<span>${escapeHtml(displayName)}</span><button type="button" data-picker-remove="${kind}" data-item-id="${escapeAttr(it.id)}" aria-label="${escapeHtml(t('adminRemoveItem'))}: ${escapeHtml(displayName)}">×</button></span>`;
    }).join('');
  }

  function syncItemPickers() {
    const req = adminPickerState.required.selected;
    for (const id of [...adminPickerState.recommended.selected.keys()]) {
      if (req.has(id)) adminPickerState.recommended.selected.delete(id);
    }
    renderPickerSelected('required');
    renderPickerSelected('recommended');
    renderPickerResults('required');
    renderPickerResults('recommended');
  }

  function addPickerItem(kind, item) {
    if (!item || !item.id) return;
    if (kind === 'recommended' && adminPickerState.required.selected.has(item.id)) return;
    adminPickerState[kind].selected.set(item.id, item);
    if (kind === 'required') adminPickerState.recommended.selected.delete(item.id);
    const els = adminPickerEls[kind];
    if (els.search) els.search.value = '';
    adminPickerState[kind].results = [];
    syncItemPickers();
    els.search?.focus();
  }

  function removePickerItem(kind, id) {
    adminPickerState[kind].selected.delete(id);
    syncItemPickers();
  }

  async function searchAdminItems(query) {
    const q = String(query || '').trim();
    const nq = normalize(q);
    const local = INVENTORY_ITEMS
      .filter(it => !nq || normalize([it.name?.es, it.name?.mx, it.name?.en, it.bungieName].filter(Boolean).join(' ')).includes(nq))
      .map(curatedPickerItem);
    if (nq.length < 2) return local.slice(0, 12);
    let remote = [];
    try {
      const res = await fetch(`/api/admin/catalog?q=${encodeURIComponent(q)}&limit=20`);
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        remote = (Array.isArray(data.items) ? data.items : []).map(normalizePickerItem).filter(Boolean);
      }
    } catch { /* solo catálogo local */ }
    const localKeys = new Set(local.map(it => normalize(it.nameEn || it.name)));
    const merged = [...local];
    for (const it of remote) {
      if (merged.some(x => x.id === it.id)) continue;
      if (it.id.startsWith('itm_') && localKeys.has(normalize(it.nameEn || it.name))) continue;
      merged.push(it);
    }
    return merged.slice(0, 20);
  }

  function queueAdminPickerSearch(kind) {
    const st = adminPickerState[kind];
    const els = adminPickerEls[kind];
    if (!els.search) return;
    if (st.timer) clearTimeout(st.timer);
    const seq = ++st.seq;
    const query = els.search.value;
    st.timer = setTimeout(async () => {
      const results = await searchAdminItems(query);
      if (seq !== st.seq) return;
      st.results = results;
      renderPickerResults(kind);
    }, 250);
  }

  async function hydratePickerItems(kind, ids) {
    const st = adminPickerState[kind];
    for (const rawId of (ids || [])) {
      const id = String(rawId);
      if (kind === 'recommended' && adminPickerState.required.selected.has(id)) continue;
      if (st.selected.has(id)) continue;
      let item = null;
      const cat = itemById(id);
      if (cat) item = curatedPickerItem(cat);
      else if (id.startsWith('itm_')) {
        try {
          const res = await fetch(`/api/admin/catalog?hash=${encodeURIComponent(id.slice(4))}`);
          if (res.ok) {
            const data = await res.json().catch(() => ({}));
            item = normalizePickerItem((data.items || [])[0]);
          }
        } catch { /* placeholder abajo */ }
        if (!item) item = { id, name: id, nameEs: id, nameMx: id, nameEn: id, icon: '', metaText: '' };
      } else {
        item = { id, name: id, nameEs: id, nameMx: id, nameEn: id, icon: '', metaText: '' };
      }
      if (item) st.selected.set(id, item);
    }
    syncItemPickers();
  }

  function initAdminPickers() {
    for (const kind of ['required', 'recommended']) {
      const els = adminPickerEls[kind];
      if (!els.search) continue;
      els.search.addEventListener('input', () => queueAdminPickerSearch(kind));
      els.search.addEventListener('focus', () => queueAdminPickerSearch(kind));
      els.results?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-picker-add]');
        if (!btn || btn.disabled) return;
        const item = adminPickerState[kind].results.find(x => x.id === btn.dataset.itemId);
        if (item) addPickerItem(kind, item);
      });
      els.selected?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-picker-remove]');
        if (!btn) return;
        removePickerItem(kind, btn.dataset.itemId);
      });
    }
  }

  const ADMIN_SLOTS = ['Subclase', 'Exótico', 'Arma', 'Primaria', 'Especial', 'Energética', 'Pesada', 'Alternativa', 'Mods', 'Stats'];

  function addLoadoutRow(row = {}) {
    if (!abLoadoutRows) return;
    const wrap = document.createElement('div');
    wrap.className = 'admin-loadout-row';
    if (row.id) wrap.dataset.abId = String(row.id);
    if (row.icon) wrap.dataset.abIcon = String(row.icon);
    const current = ADMIN_SLOTS.includes(row.slot) ? row.slot : 'Arma';
    const opts = ADMIN_SLOTS.map(s => `<option value="${escapeAttr(s)}" ${s === current ? 'selected' : ''}>${escapeHtml(labelSlot(s))}</option>`).join('');
    wrap.innerHTML = `
      <select class="text-input admin-slot-select" data-ab-slot aria-label="${escapeAttr(t('adminSlot'))}">${opts}</select>
      <input class="text-input" type="text" data-ab-item maxlength="180" placeholder="${escapeAttr(t('adminItemPlaceholder'))}" aria-label="${escapeAttr(t('adminItem'))}" value="${escapeAttr(row.item || '')}" />
      <button type="button" class="admin-row-remove" data-ab-remove-row title="${escapeAttr(t('adminRemoveRow'))}" aria-label="${escapeAttr(t('adminRemoveRow'))}">×</button>`;
    abLoadoutRows.appendChild(wrap);
  }

  function resetAdminForm() {
    adminEditingId = null;
    if (!adminBuildForm) return;
    adminBuildForm.reset();
    for (const kind of ['required', 'recommended']) {
      adminPickerState[kind].selected.clear();
      adminPickerState[kind].results = [];
      adminPickerState[kind].seq++;
    }
    if (abLoadoutRows) abLoadoutRows.innerHTML = '';
    addLoadoutRow({ slot: 'Subclase', item: '' });
    syncItemPickers();
    if (abSubmit) abSubmit.textContent = t('adminPublish');
    if (abCancelEdit) abCancelEdit.hidden = true;
    setAdminStatus(abStatus, '', false);
  }

  function collectAdminPayload() {
    const rows = abLoadoutRows ? Array.from(abLoadoutRows.querySelectorAll('.admin-loadout-row')) : [];
    const loadout = rows.map(row => {
      const entry = {
        slot: row.querySelector('[data-ab-slot]')?.value || 'Arma',
        item: (row.querySelector('[data-ab-item]')?.value || '').trim()
      };
      if (row.dataset.abId) entry.id = row.dataset.abId;
      if (row.dataset.abIcon) entry.icon = row.dataset.abIcon;
      return entry;
    }).filter(r => r.item);
    const itemMeta = (it) => {
      const nameEs = it.nameEs || it.name || it.nameEn || '';
      const nameMx = it.nameMx || nameEs || it.nameEn || '';
      const nameEn = it.nameEn || it.name || nameEs || '';
      return { id: it.id, name: nameEs, nameEs, nameMx, nameEn, icon: it.icon || '', hash: it.hash || 0 };
    };
    return {
      name: (abName?.value || '').trim(),
      author: (abAuthor?.value || '').trim(),
      class: abClass?.value || 'Cualquiera',
      subclass: abSubclass?.value || 'A elección',
      focus: checkedValues('abFocus'),
      tags: checkedValues('abTags'),
      counters: checkedValues('abCounters'),
      required: [...adminPickerState.required.selected.keys()],
      recommended: [...adminPickerState.recommended.selected.keys()],
      requiredItems: [...adminPickerState.required.selected.values()].filter(it => it.id.startsWith('itm_')).map(itemMeta),
      recommendedItems: [...adminPickerState.recommended.selected.values()].filter(it => it.id.startsWith('itm_')).map(itemMeta),
      loadout,
      why: (abWhy?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean),
      setBonusName: (abSetName?.value || '').trim(),
      setBonusPieces: Number(abSetPieces?.value || 0),
      setBonusText: (abSetText?.value || '').trim(),
      videoUrl: (abVideo?.value || '').trim()
    };
  }

  function renderAdminList() {
    if (!abList) return;
    if (!ADMIN_BUILDS.length) {
      abList.innerHTML = `<p class="admin-empty">${escapeHtml(t('adminListEmpty'))}</p>`;
      return;
    }
    abList.innerHTML = ADMIN_BUILDS.map(b => `
      <div class="admin-list-item" data-admin-build="${escapeAttr(b.id)}">
        <div class="admin-list-main">
          <strong class="admin-list-name">${escapeHtml(b.name)}</strong>
          <span class="admin-list-meta">${escapeHtml(labelClass(b.class))} · ${escapeHtml(labelSubclass(b.subclass))} · ${escapeHtml(b.author || 'Admin')}</span>
        </div>
        <div class="admin-list-actions">
          <button type="button" class="text-btn" data-admin-edit="${escapeAttr(b.id)}">${escapeHtml(t('adminEdit'))}</button>
          <button type="button" class="text-btn admin-danger" data-admin-delete="${escapeAttr(b.id)}">${escapeHtml(t('adminDelete'))}</button>
        </div>
      </div>`).join('');
  }

  function startEditAdminBuild(id) {
    const b = byId(ADMIN_BUILDS, id);
    if (!b || !adminBuildForm) return;
    adminEditingId = id;
    abName.value = b.name || '';
    abAuthor.value = b.author || '';
    abClass.value = ['Cualquiera', 'Titán', 'Cazador', 'Hechicero'].includes(b.class) ? b.class : 'Cualquiera';
    abSubclass.value = ['A elección', 'Cualquiera', 'Solar', 'Arco', 'Vacío', 'Atadura', 'Estasis', 'Prismática'].includes(b.subclass) ? b.subclass : 'A elección';
    setCheckedValues('abFocus', b.focus);
    setCheckedValues('abTags', b.tags);
    setCheckedValues('abCounters', b.counters);
    adminPickerState.required.selected.clear();
    adminPickerState.recommended.selected.clear();
    hydratePickerItems('required', b.required).catch(() => {});
    hydratePickerItems('recommended', b.recommended).catch(() => {});
    if (abLoadoutRows) abLoadoutRows.innerHTML = '';
    (Array.isArray(b.loadout) && b.loadout.length ? b.loadout : [{ slot: 'Subclase', item: '' }]).forEach(row => addLoadoutRow(row));
    abWhy.value = (Array.isArray(b.why) ? b.why : []).join('\n');
    if (abVideo) abVideo.value = b.videoUrl || '';
    if (abSetName) abSetName.value = b.setBonus?.name || '';
    if (abSetPieces) abSetPieces.value = String(b.setBonus?.pieces || 0);
    if (abSetText) abSetText.value = b.setBonus?.description || '';
    syncItemPickers();
    abSubmit.textContent = t('adminSave');
    if (abCancelEdit) abCancelEdit.hidden = false;
    setAdminStatus(abStatus, '', false);
    adminModal?.querySelector('.admin-dialog')?.scrollTo({ top: 0, behavior: 'smooth' });
    abName.focus();
  }

  function showAdminPanel() {
    if (adminLogin) adminLogin.hidden = true;
    if (adminPanel) adminPanel.hidden = false;
  }
  function showAdminLogin() {
    if (adminLogin) adminLogin.hidden = false;
    if (adminPanel) adminPanel.hidden = true;
  }

  // Pérdida de autorización (401 sesión caducada / 403 cuenta fuera de la allowlist):
  // oculta el botón Admin y deja el modal en la pantalla de acceso con el motivo.
  function handleAdminAuthLoss(reason, message) {
    adminAuthorized = false;
    adminGateReason = reason === 'forbidden' ? 'forbidden' : (reason === 'error' ? 'error' : 'reauth');
    if (adminOpenBtn) adminOpenBtn.hidden = true;
    if (adminGateText) adminGateText.textContent = adminGateMessage(adminGateReason);
    // Un 401 implica sesión vencida: descartar el inventario importado y
    // volver la barra superior al estado desconectado.
    if (reason === 'reauth') {
      clearInventoryState();
      updateAuthUI({ connected: false });
    }
    resetAdminForm();
    showAdminLogin();
    setAdminStatus(adminLoginStatus, message || '', true);
  }

  async function verifyAdminAccess(opts = {}) {
    setAdminStatus(adminLoginStatus, '', false);
    try {
      const res = await fetch('/api/admin/verify', { headers: { accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        adminAuthorized = true;
        adminGateReason = '';
        if (adminOpenBtn) adminOpenBtn.hidden = false;
        if (adminGateText) adminGateText.textContent = adminGateMessage(adminGateReason);
        showAdminPanel();
        resetAdminForm();
        renderAdminList();
        if (!opts.silent) abName?.focus();
        return true;
      }
      if (res.status === 403) handleAdminAuthLoss('forbidden', t('adminGateForbidden'));
      else if (res.status === 401) handleAdminAuthLoss('reauth', t('adminErrAuth'));
      else handleAdminAuthLoss('error', data.message || t('adminGateError'));
      return false;
    } catch {
      handleAdminAuthLoss('error', t('adminGateError'));
      return false;
    }
  }

  async function retryAdminGate() {
    setAdminStatus(adminLoginStatus, '', false);
    const st = await refreshOAuthStatus();
    if (st && st.connected && st.isAdmin) return verifyAdminAccess();
    const reason = st === null ? 'error' : (st.connected ? 'forbidden' : 'reauth');
    const msg = reason === 'forbidden' ? t('adminGateForbidden') : (reason === 'error' ? t('adminGateError') : t('adminGateReauth'));
    handleAdminAuthLoss(reason, msg);
    return false;
  }

  function openAdmin() {
    if (!adminModal) return;
    // Defensa extra en cliente: el botón está oculto y el servidor valida igualmente.
    if (!adminAuthorized) {
      if (adminOpenBtn) adminOpenBtn.hidden = true;
      return;
    }
    adminModal.hidden = false;
    adminModal.classList.add('open');
    document.body.classList.add('admin-modal-open');
    setAdminStatus(adminLoginStatus, '', false);
    showAdminLogin();
    if (adminGateText) adminGateText.textContent = t('adminChecking');
    verifyAdminAccess();
  }

  function closeAdmin() {
    if (!adminModal) return;
    adminModal.hidden = true;
    adminModal.classList.remove('open');
    document.body.classList.remove('admin-modal-open');
    setAdminStatus(adminLoginStatus, '', false);
    if (adminOpenBtn && !adminOpenBtn.hidden) adminOpenBtn.focus();
  }

  async function deleteAdminBuild(id) {
    const b = byId(ADMIN_BUILDS, id);
    if (!b) return;
    let confirmed = true;
    try { confirmed = window.confirm(t('adminDeleteConfirm', b.name)); } catch { confirmed = false; }
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/admin/builds/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) { handleAdminAuthLoss('reauth', t('adminErrAuth')); return; }
      if (res.status === 403 && data.error !== 'origin') { handleAdminAuthLoss('forbidden', t('adminGateForbidden')); return; }
      if (!res.ok) {
        setAdminStatus(abStatus, t('adminErrDelete', data.message || `HTTP ${res.status}`), true);
        return;
      }
      ADMIN_BUILDS = ADMIN_BUILDS.filter(x => x.id !== id);
      state.liked.delete(id);
      if (state.sharedBuildId === id) clearSharedMode();
      if (adminEditingId === id) resetAdminForm();
      renderAdminList();
      recommend();
      setAdminStatus(abStatus, t('adminDeleted'), false);
    } catch (err) {
      setAdminStatus(abStatus, t('adminErrDelete', err?.message || String(err)), true);
    }
  }

  if (adminOpenBtn) adminOpenBtn.addEventListener('click', openAdmin);
  if (adminCloseBtn) adminCloseBtn.addEventListener('click', closeAdmin);
  if (adminModal) {
    adminModal.addEventListener('click', (e) => {
      if (e.target.closest('[data-admin-close]')) closeAdmin();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && adminModal && !adminModal.hidden) closeAdmin();
  });
  if (adminConnectBtn) adminConnectBtn.addEventListener('click', async () => {
    setAdminStatus(adminLoginStatus, '', false);
    await startOAuth({ onError: (msg) => setAdminStatus(adminLoginStatus, msg, true) });
  });
  if (adminRetryBtn) adminRetryBtn.addEventListener('click', () => { retryAdminGate(); });
  if (adminLogoutBtn) adminLogoutBtn.addEventListener('click', async () => {
    await disconnectOAuth();
    resetAdminForm();
    closeAdmin();
  });
  initAdminPickers();
  if (adminBuildForm) {
    adminBuildForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = collectAdminPayload();
      if (payload.name.length < 3) {
        setAdminStatus(abStatus, t('adminErrName'), true);
        abName?.focus();
        return;
      }
      if (!payload.loadout.length) {
        setAdminStatus(abStatus, t('adminErrLoadout'), true);
        return;
      }
      const editingId = adminEditingId;
      if (abSubmit) abSubmit.disabled = true;
      setAdminStatus(abStatus, t('adminSaving'), false);
      try {
        const url = editingId ? `/api/admin/builds/${encodeURIComponent(editingId)}` : '/api/admin/builds';
        const res = await fetch(url, {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) { handleAdminAuthLoss('reauth', t('adminErrAuth')); return; }
        if (res.status === 403 && data.error !== 'origin') { handleAdminAuthLoss('forbidden', t('adminGateForbidden')); return; }
        if (!res.ok) {
          setAdminStatus(abStatus, t('adminErrSave', data.message || `HTTP ${res.status}`), true);
          return;
        }
        upsertAdminBuildLocal(data.build);
        resetAdminForm();
        renderAdminList();
        recommend();
        setAdminStatus(abStatus, editingId ? t('adminUpdated') : t('adminSaved'), false);
      } catch (err) {
        setAdminStatus(abStatus, t('adminErrSave', err?.message || String(err)), true);
      } finally {
        if (abSubmit) abSubmit.disabled = false;
      }
    });
  }
  if (abAddRow) abAddRow.addEventListener('click', () => addLoadoutRow({ slot: 'Arma', item: '' }));
  if (abLoadoutRows) abLoadoutRows.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ab-remove-row]');
    if (!btn) return;
    btn.closest('.admin-loadout-row')?.remove();
  });
  if (abCancelEdit) abCancelEdit.addEventListener('click', resetAdminForm);
  if (abList) abList.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-admin-edit]');
    if (editBtn) { startEditAdminBuild(editBtn.dataset.adminEdit); return; }
    const delBtn = e.target.closest('[data-admin-delete]');
    if (delBtn) deleteAdminBuild(delBtn.dataset.adminDelete);
  });

  // ---- Init ----
  applyLangToStaticUI();
  loadState();
  renderAdminChoices();
  resetAdminForm();
  renderAdminList();

  const url = new URL(location.href);
  // Enlaces compartidos por DM: ?build=<id>&activity=<id>&variant=<variante>
  const sharedId = url.searchParams.get('build');
  const urlActivity = url.searchParams.get('activity');
  const urlVariant = url.searchParams.get('variant');
  if (urlActivity && byId(ACTIVITIES, urlActivity)) {
    state.activityId = urlActivity;
    const act = getActivity();
    state.variant = localizeVariant(act, urlVariant || variantValue(act.variants[0]));
    state.selectedMods = new Set(act.defaultModifiers);
    const urlMods = url.searchParams.get('mods');
    if (urlMods) {
      const valid = new Set(MODS.map(m => m.id));
      const parsed = urlMods.split(',').map(s => s.trim()).filter(id => valid.has(id) || /^mf_\d+$/.test(id));
      if (parsed.length) state.selectedMods = new Set(parsed);
    }
    const urlClass = url.searchParams.get('class');
    if (['Titán', 'Cazador', 'Hechicero'].includes(urlClass)) state.classFilter = urlClass;
    const urlSubclass = url.searchParams.get('subclass');
    if (['Solar', 'Arco', 'Vacío', 'Atadura', 'Estasis', 'Prismática'].includes(urlSubclass)) state.subclass = urlSubclass;
  }
  if (sharedId && byId(BUILDS, sharedId)) {
    state.sharedBuildId = sharedId;
    state.view = 'recommended';
  }

  renderActivityOptions();
  renderVariantOptions();
  renderModifiers();
  renderInventory();
  activitySearch.value = state.activityQuery;
  styleSelect.value = state.style;
  classSelect.value = state.classFilter;
  subclassSelect.value = state.subclass;
  applyCompact();
  recommend();
  // Carga las builds publicadas por admin (si el servidor local está disponible).
  loadPublishedBuilds();

  // Limpieza de credenciales que antes vivían en el navegador (ya no se usan).
  try {
    localStorage.removeItem('d2-bungie-api-key');
    localStorage.removeItem('d2-bungie-client-id');
  } catch { /* ignore */ }

  const oauthResult = url.searchParams.get('oauth');
  const oauthError = url.searchParams.get('oauth_error') || url.searchParams.get('message');
  if (oauthResult || url.searchParams.get('oauth_error')) {
    if (oauthResult === 'ok') setOauthStatus(t('oauthReady', 'Bungie'));
    else if (oauthError) setOauthStatus(t('oauthStartFail', oauthError), true);
    url.searchParams.delete('oauth');
    url.searchParams.delete('oauth_error');
    url.searchParams.delete('message');
    history.replaceState({}, '', url.pathname + (url.search || '') + (url.hash || ''));
  }

  refreshOAuthStatus().then((st) => {
    if (SERVER_CONFIG.apiKey) loadRealModifiers();
    // Si el callback de OAuth devolvió error, mantenerlo visible (refresh lo pisaría).
    if (oauthResult === 'error' && oauthError) {
      setOauthStatus(t('oauthStartFail', oauthError), true);
      return;
    }
    const needsImport = !!((oauthResult === 'ok'
      || (!state.inventory.length && st && st.connected)
      || (state.bungieProfile?.membershipId && st?.membershipId && state.bungieProfile.membershipId !== st.membershipId)));
    if (needsImport && st && st.connected) importInventory();
    else updateInventoryMeta();
  });

  // Si la pestaña vuelve a primer plano o se restaura desde bfcache, revalidamos
  // la sesión: una sesión cerrada o vencida descarta el inventario importado.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshOAuthStatus().catch(() => {});
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) refreshOAuthStatus().catch(() => {});
  });

  // Keep manifest icons in sync is not necessary; inventory uses manifest-provided icons.
})();
