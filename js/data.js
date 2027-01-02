// Catálogo de actividades, modificadores, ítems y builds.
// Los nombres usan textos oficiales del manifiesto (ES/EN) cuando aplica.

const ACTIVITIES = [
  {
    id: "gm_nightfall",
    name: { es: "Ocaso Gran Maestro", en: "Grandmaster Nightfall" },
    variants: [
      { es: "Corriente de la hiperred", en: "HyperNet Current" },
      { es: "La espada de Luz", en: "The Lightblade" },
      { es: "Lago de sombras", en: "Lake of Shadows" },
      { es: "Cuna de los viles", en: "Birthplace of the Vile" },
      { es: "El contrabandista de armas", en: "The Arms Dealer" },
      { es: "Guarida de los Demonios", en: "The Devil's Lair" },
      { es: "Galería Sextante", en: "The Glassway" },
      { es: "Campo de demostración", en: "Proving Grounds" },
      { es: "Celador de nada", en: "Warden of Nothing" },
      { es: "La corrupta", en: "The Corrupted" },
      { es: "S.A.B.E.R. caído", en: "Fallen S.A.B.E.R." },
      { es: "Siniestro del Éxodo", en: "Exodus Crash" },
      { es: "Espira Invertida", en: "The Inverted Spire" },
      { es: "La terminal de perspicacia", en: "The Insight Terminus" },
      { es: "El Cubil Hueco", en: "The Hollowed Lair" },
      { es: "El Bastión Escarlata", en: "The Scarlet Keep" },
      { es: "La deshonra", en: "The Disgraced" }
    ],
    defaultModifiers: ["overload", "barrier", "unstoppable", "surges_arc", "threat_solar", "limited_revives"],
    tags: ["endgame", "pve", "champions", "match_game", "survivability"]
  },
  {
    id: "raid",
    name: { es: "Incursión (raid)", en: "Raid" },
    variants: [
      { es: "El filo de la salvación", en: "Salvation's Edge" },
      { es: "Raíz de las pesadillas", en: "Root of Nightmares" },
      { es: "Juramento del discípulo", en: "Vow of the Disciple" },
      { es: "Cámara de Cristal", en: "Vault of Glass" },
      { es: "Cripta de la Piedra Profunda", en: "Deep Stone Crypt" },
      { es: "Jardín de la Salvación", en: "Garden of Salvation" },
      { es: "Último deseo", en: "Last Wish" },
      { es: "El fin de Crota", en: "Crota's End" },
      { es: "Caída del Rey", en: "King's Fall" }
    ],
    defaultModifiers: ["surges_strand", "overload", "unstoppable"],
    tags: ["endgame", "pve", "dps", "team"]
  },
  {
    id: "dungeon",
    name: { es: "Mazmorra", en: "Dungeon" },
    variants: [
      { es: "Huésped vespertino", en: "Vesper's Host" },
      { es: "Doctrina desgarrada", en: "Sundered Doctrine" },
      { es: "Espectros de las Profundidades", en: "Ghosts of the Deep" },
      { es: "Espira de la vigía", en: "Spire of the Watcher" },
      { es: "Dualidad", en: "Duality" },
      { es: "Garras de la avaricia", en: "Grasp of Avarice" },
      { es: "Profecía", en: "Prophecy" },
      { es: "Foso de la Herejía", en: "Pit of Heresy" },
      { es: "El trono despedazado", en: "The Shattered Throne" },
      { es: "Ruina de la guerrera", en: "Warlord's Ruin" }
    ],
    defaultModifiers: ["barrier", "unstoppable", "surges_void"],
    tags: ["endgame", "pve", "solo_friendly"]
  },
  {
    id: "legend_campaign",
    name: { es: "Actividad legendaria / campaña", en: "Legendary activity / campaign" },
    variants: [
      { es: "Misión legendaria", en: "Legendary mission" },
      { es: "Acometida: Lista de juego", en: "Onslaught: Playlist" }
    ],
    defaultModifiers: ["surges_solar", "threat_arc"],
    tags: ["pve", "density", "survivability"]
  },
  {
    id: "vanguard_ops",
    name: { es: "Operaciones de la Vanguardia", en: "Vanguard Ops" },
    variants: [
      { es: "Lista de juego", en: "Playlist" }
    ],
    defaultModifiers: ["surges_arc"],
    tags: ["pve", "casual", "adclear"]
  },
  {
    id: "crucible",
    name: { es: "Crisol (PvP)", en: "Crucible (PvP)" },
    variants: [
      { es: "Control", en: "Control" },
      { es: "Supremacía", en: "Supremacy" },
      { es: "Pruebas de Osiris", en: "Trials of Osiris" },
      { es: "Competitivo", en: "Competitive" }
    ],
    defaultModifiers: [],
    tags: ["pvp", "duel", "neutral"]
  },
  {
    id: "gambit",
    name: { es: "Gambito", en: "Gambit" },
    variants: [
      { es: "Clásico", en: "Classic" }
    ],
    defaultModifiers: [],
    tags: ["pvevp", "adclear", "invasion"]
  }
];

const MODIFIERS = [
  { id: "barrier", label: { es: "Barrera", en: "Barrier" }, tag: "champions", counters: ["anti_barrier"], icon: "./assets/barrier.png" },
  { id: "overload", label: { es: "Sobrecarga", en: "Overload" }, tag: "champions", counters: ["anti_overload"], icon: "./assets/overload.png" },
  { id: "unstoppable", label: { es: "Imparable", en: "Unstoppable" }, tag: "champions", counters: ["anti_unstoppable"], icon: "./assets/unstoppable.png" },
  { id: "match_game", label: { es: "Juego Igualado", en: "Match Game" }, tag: "survivability", counters: ["shield_match"] },
  { id: "limited_revives", label: { es: "Reanimaciones limitadas", en: "Limited Revives" }, tag: "survivability", counters: ["survivability"] },
  { id: "threat_solar", label: { es: "Amenaza Solar", en: "Solar Threat" }, tag: "threat", counters: ["resist_solar"] },
  { id: "threat_arc", label: { es: "Amenaza de Arco", en: "Arc Threat" }, tag: "threat", counters: ["resist_arc"] },
  { id: "threat_void", label: { es: "Amenaza de Vacío", en: "Void Threat" }, tag: "threat", counters: ["resist_void"] },
  { id: "surges_arc", label: { es: "Sobrecarga de Arco", en: "Arc Surge" }, tag: "surge", counters: ["arc"] },
  { id: "surges_solar", label: { es: "Sobrecarga Solar", en: "Solar Surge" }, tag: "surge", counters: ["solar"] },
  { id: "surges_void", label: { es: "Sobrecarga de Vacío", en: "Void Surge" }, tag: "surge", counters: ["void"] },
  { id: "surges_strand", label: { es: "Sobrecarga de Atadura", en: "Strand Surge" }, tag: "surge", counters: ["strand"] }
];

const INVENTORY_ITEMS = [
  // Nombres oficiales del manifest de Bungie: es = España, mx = Latinoamérica (México), en = inglés.
  // bungieName = nombre en inglés (clave estable para mapear el inventario importado).
  { id: "exo_synthoceps", name: { es: "Síntoceps", mx: "Sinteceps", en: "Synthoceps" }, bungieName: "Synthoceps", type: "exotic", class: "titan", tags: ["dps", "melee"], hash: 2002759681, icon: "https://www.bungie.net/common/destiny2_content/icons/9f51bbad83aeb142eb56d9faf7440662.jpg" },
  { id: "exo_heart_inmost", name: { es: "Corazón de la Luz más Íntima", mx: "Corazón de la luz interna", en: "Heart of Inmost Light" }, bungieName: "Heart of Inmost Light", type: "exotic", class: "titan", tags: ["survivability", "ability"], hash: 502173648, icon: "https://www.bungie.net/common/destiny2_content/icons/34f23604746fc260a2153e93ccfaec7f.jpg" },
  { id: "exo_loreley", name: { es: "Yelmo Esplendor de Loreley", mx: "Yelmo esplendoroso de Loreley", en: "Loreley Splendor Helm" }, bungieName: "Loreley Splendor Helm", type: "exotic", class: "titan", tags: ["survivability", "solar"], hash: 4258262391, icon: "https://www.bungie.net/common/destiny2_content/icons/aeda17ea7c8071b1156258b09f4219f3.jpg" },
  { id: "exo_omnioculus", name: { es: "Omnioculus", mx: "Omnioculus", en: "Omnioculus" }, bungieName: "Omnioculus", type: "exotic", class: "hunter", tags: ["support", "survivability", "void"], hash: 4255001288, icon: "https://www.bungie.net/common/destiny2_content/icons/9b5e31b72b4c2b7061a7857eba7f8863.jpg" },
  { id: "exo_gyrfalcon", name: { es: "Cota Gerifalte", mx: "Cota de gerifalte", en: "Gyrfalcon's Hauberk" }, bungieName: "Gyrfalcon's Hauberk", type: "exotic", class: "hunter", tags: ["support", "void"], hash: 2447096246, icon: "https://www.bungie.net/common/destiny2_content/icons/e6e10342a97eb3f6b974399ef7214e75.jpg" },
  { id: "exo_star_eater", name: { es: "Escamas de Devoraestrellas", mx: "Escamas devoraestrellas", en: "Star-Eater Scales" }, bungieName: "Star-Eater Scales", type: "exotic", class: "hunter", tags: ["dps", "arc", "solar"], hash: 1006498763, icon: "https://www.bungie.net/common/destiny2_content/icons/5b7f647435bbe18d2c83d3691758184c.jpg" },
  { id: "exo_cenotaph", name: { es: "Máscara Cenotafio", mx: "Máscara de cenotafio", en: "Cenotaph Mask" }, bungieName: "Cenotaph Mask", type: "exotic", class: "warlock", tags: ["support", "heavy", "solar"], hash: 3589022772, icon: "https://www.bungie.net/common/destiny2_content/icons/791e1f8a406356533b82a7adba087812.jpg" },
  { id: "exo_sunbracers", name: { es: "Brazaletes Solares", mx: "Brazaletes solares", en: "Sunbracers" }, bungieName: "Sunbracers", type: "exotic", class: "warlock", tags: ["adclear", "solar"], hash: 950745251, icon: "https://www.bungie.net/common/destiny2_content/icons/220fda89a88058f84725ff1df39a9f5e.jpg" },
  { id: "exo_osmiomancy", name: { es: "Guantes de Osmiomancia", mx: "Guantes de osmiomancia", en: "Osmiomancy Gloves" }, bungieName: "Osmiomancy Gloves", type: "exotic", class: "warlock", tags: ["adclear", "stasis"], hash: 2555349547, icon: "https://www.bungie.net/common/destiny2_content/icons/50c84155502586d5b852ce853131ee48.jpg" },
  // Armas
  { id: "wp_wishender", name: { es: "Terminadeseos", mx: "Terminadeseos", en: "Wish-Ender" }, bungieName: "Wish-Ender", type: "weapon", tags: ["anti_barrier", "survivability"], hash: 814876684, icon: "https://www.bungie.net/common/destiny2_content/icons/8e5d7a68305a0d1e53ccade9398c7e8b.jpg" },
  { id: "wp_arbalest", name: { es: "Arbalesta", mx: "Arbalesta", en: "Arbalest" }, bungieName: "Arbalest", type: "weapon", tags: ["anti_barrier", "shield_match"], hash: 2130065553, icon: "https://www.bungie.net/common/destiny2_content/icons/c95ea75fe09d9f090a88d5322923d07a.jpg" },
  { id: "wp_thunderlord", name: { es: "Señor del Trueno", mx: "Señor del Trueno", en: "Thunderlord" }, bungieName: "Thunderlord", type: "weapon", tags: ["anti_overload", "dps", "arc", "adclear"], hash: 3325463374, icon: "https://www.bungie.net/common/destiny2_content/icons/4a08027f7b5752f84d183ecc61682c3e.jpg" },
  { id: "wp_divinity", name: { es: "Divinidad", mx: "Divinidad", en: "Divinity" }, bungieName: "Divinity", type: "weapon", tags: ["support", "dps", "anti_overload"], hash: 4103414242, icon: "https://www.bungie.net/common/destiny2_content/icons/c6aa03536fd68b5fca5ad6b83ea0cf1e.jpg" },
  { id: "wp_tractor", name: { es: "Cañón a Tracción", mx: "Cañón Tractor", en: "Tractor Cannon" }, bungieName: "Tractor Cannon", type: "weapon", tags: ["support", "dps"], hash: 3580904581, icon: "https://www.bungie.net/common/destiny2_content/icons/6afd31f787ff68d32e1f574686494606.jpg" },
  { id: "wp_microcosm", name: { es: "Microcosmos", mx: "Microcosmos", en: "Microcosm" }, bungieName: "Microcosm", type: "weapon", tags: ["dps", "shield_match"], hash: 4207066264, icon: "https://www.bungie.net/common/destiny2_content/icons/8fc373a11adc417aab9a3ef4bab3bbe3.jpg" },
  { id: "wp_sunshot", name: { es: "Disparo Solar", mx: "Disparo Solar", en: "Sunshot" }, bungieName: "Sunshot", type: "weapon", tags: ["adclear", "solar"], hash: 2907129557, icon: "https://www.bungie.net/common/destiny2_content/icons/f45a7d8e52bf0d88bbd43d4354878313.jpg" },
  { id: "wp_graviton", name: { es: "Lanza Gravitatoria", mx: "Lanza Gravitatoria", en: "Graviton Lance" }, bungieName: "Graviton Lance", type: "weapon", tags: ["adclear", "void"], hash: 3628991658, icon: "https://www.bungie.net/common/destiny2_content/icons/ce9043979a6e35bf4d3952f5cf251a49.jpg" },
  { id: "wp_conditional", name: { es: "Finalidad Condicional", mx: "Finalidad condicional", en: "Conditional Finality" }, bungieName: "Conditional Finality", type: "weapon", tags: ["dps", "solar", "stasis"], hash: 3371017761, icon: "https://www.bungie.net/common/destiny2_content/icons/c9b4d65adcdfcadde871e5961ce912fb.jpg" }
];

const BUILDS = [
  {
    id: "titan_strand_banner",
    name: "Titán Atadura · Banner of War",
    author: "Mara (comunidad)",
    class: "Titán",
    subclass: "Atadura",
    focus: ["survivability", "adclear"],
    tags: ["pve", "endgame", "survivability", "adclear", "strand"],
    counters: ["anti_barrier", "anti_unstoppable"],
    required: ["exo_synthoceps", "wp_wishender"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Atadura (Berserker) · Banner of War + Into the Fray" },
      { slot: "Exótico", item: "Synthoceps", id: "exo_synthoceps" },
      { slot: "Arma", item: "Terminadeseos (anti-barrera)", id: "wp_wishender" },
      { slot: "Energética", item: "Fusión de estasis (campeones)" },
      { slot: "Pesada", item: "Ametralladora/espada según encuentro" },
      { slot: "Mods", item: "Resistencia al daño, Orbes de Poder, Font of Might" }
    ],
    why: [
      "Gran supervivencia sostenida para contenido difícil.",
      "Buen ad-clear con suspensión y daño cuerpo a cuerpo.",
      "Cubre campeones barrera/imparable con el set recomendado."
    ]
  },
  {
    id: "warlock_solar_cenotaph",
    name: "Hechicero Solar · Cenotafio de apoyo",
    author: "Nexa (comunidad)",
    class: "Hechicero",
    subclass: "Solar",
    focus: ["support", "dps"],
    tags: ["pve", "endgame", "support", "dps", "team", "solar"],
    counters: ["anti_barrier", "anti_unstoppable"],
    required: ["exo_cenotaph", "wp_divinity"],
    recommended: ["wp_arbalest"],
    loadout: [
      { slot: "Subclase", item: "Solar (Well of Radiance) · Helion / curación" },
      { slot: "Exótico", item: "Máscara Cenotafio", id: "exo_cenotaph" },
      { slot: "Arma", item: "Divinidad (debuff + soporte)", id: "wp_divinity" },
      { slot: "Alternativa", item: "Arbalesta para barreras/escudos", id: "wp_arbalest" },
      { slot: "Pesada", item: "Lanzacohetes/lineal de daño" },
      { slot: "Mods", item: "Generación de munición pesada, Font of Might solar" }
    ],
    why: [
      "Excelente para raids: apoyo, munición y pozo de radiancia.",
      "Mejora el DPS del equipo y aporta seguridad.",
      "Funciona muy bien cuando hay sobrecarga de Solar."
    ]
  },
  {
    id: "hunter_void_omni",
    name: "Cazador Vacío · Omnioculus invisible",
    author: "Riven (comunidad)",
    class: "Cazador",
    subclass: "Vacío",
    focus: ["support", "survivability"],
    tags: ["pve", "endgame", "support", "survivability", "void", "solo_friendly"],
    counters: ["anti_barrier"],
    required: ["exo_omnioculus", "wp_wishender"],
    recommended: ["wp_graviton"],
    loadout: [
      { slot: "Subclase", item: "Vacío (Nightstalker) · granadas de humo + invisibilidad" },
      { slot: "Exótico", item: "Omnioculus", id: "exo_omnioculus" },
      { slot: "Arma", item: "Terminadeseos o primaria con anti-barrera", id: "wp_wishender" },
      { slot: "Energética", item: "Arma de vacío para sinergia (ej. Lanza Gravitatoria)", id: "wp_graviton" },
      { slot: "Mods", item: "Resistencias, Recuperación, utilidad de orbes" }
    ],
    why: [
      "Muy segura para GMs y contenido difícil.",
      "Aporta invisibilidad y utilidad al equipo.",
      "Buena opción cuando la prioridad es sobrevivir."
    ]
  },
  {
    id: "warlock_solar_sunbracers",
    name: "Hechicero Solar · Sunbracers ad-clear",
    author: "Luz (comunidad)",
    class: "Hechicero",
    subclass: "Solar",
    focus: ["adclear", "survivability"],
    tags: ["pve", "adclear", "solar", "density", "casual"],
    counters: [],
    required: ["exo_sunbracers", "wp_sunshot"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Solar (Dawnblade) · granadas solares perpetuas" },
      { slot: "Exótico", item: "Brazaletes Solares", id: "exo_sunbracers" },
      { slot: "Arma", item: "Disparo Solar para limpiar oleadas", id: "wp_sunshot" },
      { slot: "Mods", item: "Mods de granada / Font of Might solar" }
    ],
    why: [
      "Limpieza de oleadas muy rápida.",
      "Brilla en actividades con mucha densidad de enemigos.",
      "Bajo esfuerzo de ejecución."
    ]
  },
  {
    id: "hunter_arc_thunder",
    name: "Cazador Arco · DPS con Thunderlord",
    author: "Kade (comunidad)",
    class: "Cazador",
    subclass: "Arco",
    focus: ["dps", "adclear"],
    tags: ["pve", "dps", "arc", "adclear"],
    counters: ["anti_overload"],
    required: ["exo_star_eater", "wp_thunderlord"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Arco (Gathering Storm) para DPS" },
      { slot: "Exótico", item: "Escamas de Devoraestrellas", id: "exo_star_eater" },
      { slot: "Pesada", item: "Señor del Trueno (anti-sobrecarga)", id: "wp_thunderlord" },
      { slot: "Mods", item: "Siphon de arco / amplificación" }
    ],
    why: [
      "Buen daño de súper y pesada.",
      "Thunderlord ayuda con sobrecarga y ad-clear.",
      "Encaja cuando hay sobrecarga de Arco."
    ]
  },
  {
    id: "hunter_void_gyrfalcon",
    name: "Cazador Vacío · Gyrfalcon soporte/DPS",
    author: "Mara (comunidad)",
    class: "Cazador",
    subclass: "Vacío",
    focus: ["support", "dps"],
    tags: ["pve", "support", "dps", "void", "team"],
    counters: ["anti_barrier"],
    required: ["exo_gyrfalcon", "wp_tractor"],
    recommended: ["wp_graviton"],
    loadout: [
      { slot: "Subclase", item: "Vacío (Nightstalker) · volátil + humo" },
      { slot: "Exótico", item: "Cota Gerifalte", id: "exo_gyrfalcon" },
      { slot: "Energética", item: "Cañón a Tracción para debuff", id: "wp_tractor" },
      { slot: "Primaria", item: "Arma de vacío para salir de invisibilidad", id: "wp_graviton" },
      { slot: "Mods", item: "Recolectores, recarga, utilidad de vacío" }
    ],
    why: [
      "Da debuff y soporte sin perder daño personal.",
      "Muy útil en encuentros de equipo.",
      "Sinergiza con sobrecargas de Vacío."
    ]
  },
  {
    id: "titan_solar_loreley",
    name: "Titán Solar · Loreley seguro",
    author: "Sol (comunidad)",
    class: "Titán",
    subclass: "Solar",
    focus: ["survivability", "adclear"],
    tags: ["pve", "survivability", "adclear", "solar", "solo_friendly"],
    counters: ["anti_unstoppable"],
    required: ["exo_loreley", "wp_sunshot"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Solar (Sunbreaker) · Sol Invictus + restauración" },
      { slot: "Exótico", item: "Yelmo Esplendor de Loreley", id: "exo_loreley" },
      { slot: "Arma", item: "Disparo Solar o solar para ad-clear", id: "wp_sunshot" },
      { slot: "Mods", item: "Resistencia solar, orbes, holster" }
    ],
    why: [
      "Muy difícil de matar en actividades difíciles.",
      "Buena opción para juego en solitario.",
      "Aprovecha sobrecargas/amenazas solares."
    ]
  },
  {
    id: "warlock_stasis_osmiomancy",
    name: "Hechicero Estasis · Osmiomancia control",
    author: "Nexa (comunidad)",
    class: "Hechicero",
    subclass: "Estasis",
    focus: ["adclear", "survivability"],
    tags: ["pve", "adclear", "control", "stasis", "endgame"],
    counters: ["anti_overload", "anti_unstoppable"],
    required: ["exo_osmiomancy"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Estasis (Shadebinder) · torretas de granada" },
      { slot: "Exótico", item: "Guantes de Osmiomancia", id: "exo_osmiomancy" },
      { slot: "Arma", item: "Fusión de estasis para utilidad" },
      { slot: "Mods", item: "Cargas de luz, regeneración de granada" }
    ],
    why: [
      "Controla habitaciones enteras y congela amenazas.",
      "Aporta seguridad en contenido legendario.",
      "Puede cubrir campeones con armas/mods adecuados."
    ]
  },
  {
    id: "titan_void_heart",
    name: "Titán Vacío · Corazón de la Luz y Arbalesta",
    author: "Mara (comunidad)",
    class: "Titán",
    subclass: "Vacío",
    focus: ["survivability", "support"],
    tags: ["pve", "endgame", "survivability", "support", "team", "void"],
    counters: ["anti_barrier"],
    required: ["exo_heart_inmost", "wp_arbalest"],
    recommended: ["wp_graviton"],
    loadout: [
      { slot: "Subclase", item: "Vacío (Sentinel) · Bastión de Alba y detonaciones volátiles" },
      { slot: "Exótico", item: "Corazón de la Luz más Íntima", id: "exo_heart_inmost" },
      { slot: "Arma", item: "Arbalesta (anti-barrera y escudos)", id: "wp_arbalest" },
      { slot: "Energética", item: "Lanza Gravitatoria para ad-clear de vacío", id: "wp_graviton" },
      { slot: "Mods", item: "Resistencias, recuperación de habilidades y orbes de Poder" }
    ],
    why: [
      "Mucha supervivencia y habilidades casi siempre disponibles.",
      "Arbalesta cubre campeones barrera y escudos elementales.",
      "El daño volátil de vacío limpia grupos con facilidad."
    ]
  },
  {
    id: "titan_arc_heart",
    name: "Titán Arco · Corazón de la Luz y Thunderlord",
    author: "Kade (comunidad)",
    class: "Titán",
    subclass: "Arco",
    focus: ["dps", "adclear"],
    tags: ["pve", "endgame", "dps", "adclear", "arc", "champions"],
    counters: ["anti_overload"],
    required: ["exo_heart_inmost", "wp_thunderlord"],
    recommended: ["wp_wishender"],
    loadout: [
      { slot: "Subclase", item: "Arco (Striker) · Golpe de Trueno y carga de habilidades" },
      { slot: "Exótico", item: "Corazón de la Luz más Íntima", id: "exo_heart_inmost" },
      { slot: "Pesada", item: "Señor del Trueno (anti-sobrecarga y DPS)", id: "wp_thunderlord" },
      { slot: "Arma", item: "Terminadeseos para barreras y daño sostenido", id: "wp_wishender" },
      { slot: "Mods", item: "Siphon de arco, resistencias y amplificación" }
    ],
    why: [
      "Daño pesado sólido con Thunderlord y buena limpieza con arco.",
      "El Corazón de la Luz mantiene las habilidades disponibles.",
      "Cubre campeones de sobrecarga y suma opción anti-barrera."
    ]
  },
  {
    id: "hunter_solar_stareater",
    name: "Cazador Solar · Escamas de Devoraestrellas",
    author: "Sol (comunidad)",
    class: "Cazador",
    subclass: "Solar",
    focus: ["dps", "adclear"],
    tags: ["pve", "endgame", "dps", "adclear", "solar", "solo_friendly"],
    counters: ["anti_barrier"],
    required: ["exo_star_eater", "wp_sunshot"],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "Solar (Gunslinger) · Cuchillo de ignición y súper de daño" },
      { slot: "Exótico", item: "Escamas de Devoraestrellas", id: "exo_star_eater" },
      { slot: "Arma", item: "Disparo Solar para ad-clear y escudos solares", id: "wp_sunshot" },
      { slot: "Energética", item: "Fusión solar o arma con anti-barrera" },
      { slot: "Pesada", item: "Lanzacohetes o lineal para jefes" },
      { slot: "Mods", item: "Orbes de Poder, recarga y Font of Might solar" }
    ],
    why: [
      "Daño de súper muy alto con el súper solar correcto.",
      "Disparo Solar limpia oleadas y rompe escudos solares.",
      "Funciona bien en solitario y en equipo."
    ]
  },
  {
    id: "pvp_generic_crucible",
    name: "PvP · Build de duelo fiable",
    author: "CrucibleLab",
    class: "Cualquiera",
    subclass: "A elección",
    focus: ["duel", "neutral"],
    tags: ["pvp", "duel", "neutral"],
    counters: [],
    required: [],
    recommended: [],
    loadout: [
      { slot: "Subclase", item: "La que domines (prioriza neutral game)" },
      { slot: "Exótico", item: "Exótico que mejore duelo/supervivencia" },
      { slot: "Primaria", item: "Cañón de mano / pulso estable" },
      { slot: "Especial", item: "Fusión/escopeta según mapa" },
      { slot: "Stats", item: "Prioriza Recuperación/Resiliencia y manejo" }
    ],
    why: [
      "En PvP la consistencia pesa más que una build de moda.",
      "Ajusta el especial al mapa y al modo.",
      "Evita builds pensadas solo para PvE."
    ]
  }
];


