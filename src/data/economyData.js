// Datos estructurados de la economía de Geneg (Sistema Amalgama)

export const SETTLEMENT_SCALES = [
  {
    id: 'pueblo',
    label: 'Pueblo',
    factor: 0.5,
    badge: '×0,5',
    description: 'Aldeas, postas rurales y asentamientos remotos. Menor oferta y piezas más modestas.',
  },
  {
    id: 'ciudad-normal',
    label: 'Ciudad Normal',
    factor: 1,
    badge: '×1',
    description: 'Precio de referencia estándar en mercados urbanos, gremios y plazas provinciales.',
  },
  {
    id: 'ciudad-grande',
    label: 'Ciudad Grande',
    factor: 2,
    badge: '×2',
    description: 'Capitales, metrópolis y TownPads principales. Alta demanda, aranceles y mano de obra cara.',
  },
];

export const QUALITY_TIERS = [
  {
    id: 'chatarra',
    label: 'Chatarra',
    factor: 0.5,
    badge: '×0,5',
    color: '#8f98a3',
    description: 'Oxidado, defectuoso o remendado. Sirve para salir del paso, pero suele fallar en el peor momento.',
  },
  {
    id: 'baja',
    label: 'Baja',
    factor: 1,
    badge: '×1',
    color: '#7da2c2',
    description: 'Producción común de serie o herrería local básica. Funcional y sin florituras.',
  },
  {
    id: 'media',
    label: 'Media',
    factor: 2,
    badge: '×2',
    color: '#5fb88b',
    description: 'Acabado cuidado por un artesano competente. Equilibrado, fiable y habitual entre veteranos.',
  },
  {
    id: 'alta',
    label: 'Alta',
    factor: 10,
    badge: '×10',
    color: '#d4a64c',
    description: 'Forja de élite, aleaciones raras o diseño a medida. Símbolo de estatus entre héroes y oficiales.',
  },
  {
    id: 'maestra',
    label: 'Maestra',
    factor: 100,
    badge: '×100',
    color: '#c084fc',
    description: 'Obra irrepetible de un maestro legendario o reliquia arcana. Digna de nobles, reyes y figuras del Ranking.',
  },
];

export const CURRENCIES = [
  {
    id: 'creditos',
    name: 'Créditos (Cr)',
    tag: 'Divisa Oficial · Fundada en 13.621',
    symbol: 'Cr',
    rateLabel: 'Base 1 : 1',
    regions: 'Primordia · CUC · Imperio SMA · Maresmia · Costas de Northlands · Skylands',
    summary:
      'Moneda fiduciaria estandarizada tras el auge comercial del Imperio SMA y las Ciudades Unidas de Conectia. Se maneja tanto en fichas metálicas selladas como en registros digitales en las zonas tecnológicamente avanzadas.',
    highlights: [
      'Aceptada en casi todos los puertos, capitales y corredores comerciales (Pads).',
      'Pierde cobertura en regiones aisladas sin conexión con el banco central de SMA.',
      'Permite transacciones masivas sin transportar toneladas de metal precioso.',
    ],
  },
  {
    id: 'metales-norte',
    name: 'Minerales y Metales',
    tag: 'Northlands (Interior)',
    symbol: 'Fe / Ag',
    rateLabel: 'Trueque por peso',
    regions: 'Interior y norte profundo de las Northlands',
    summary:
      'Las tribus norteñas rechazan los créditos fuera de la costa: el valor se mide en hierro forjado, cobre, plata o aleaciones útiles para sobrevivir al frío y a las bestias.',
    highlights: [
      'Imprescindible en expediciones más allá del Golfo de Enjarde.',
      'Las herramientas prácticas suelen valer más que las joyas ornamentales.',
    ],
  },
  {
    id: 'estirge-vortice',
    name: 'Oro, Plata y Ojos de Estirge',
    tag: 'Tribus del Vórtice',
    symbol: 'OE',
    rateLabel: 'Alto valor ritual',
    regions: 'Niveles medios y profundos del Vórtice',
    summary:
      'Donde la Niebla Refractaria corta la conexión bancaria, regresan el oro y la plata junto a los codiciados Ojos de Estirge, usados en rituales y para guiar animales dentro de la neblina.',
    highlights: [
      'Un solo Ojo de Estirge en buen estado puede financiar meses de estancia en frontera.',
      'Cazar estirges en la niebla es tan lucrativo como mortal.',
    ],
  },
  {
    id: 'urboro-perlas',
    name: 'Urboro, Borrascante y Bienes de Lujo',
    tag: 'Intercambio Especializado',
    symbol: '★',
    rateLabel: 'Precio fluctuante',
    regions: 'Skylands · CUC (Downtowns) · Maresmia',
    summary:
      'En mercados negros, alturas volcánicas y enclaves sumergidos se negocia directamente con recursos estratégicos: Vasijas de Urboro, cristal de Borrascante, perlas tratadas o Cúmulo Celeste.',
    highlights: [
      'El tráfico de Cúmulo Celeste está prohibido fuera de acuerdos formales con Skylands.',
      'En las Downtowns de Conectia el trueque evita el rastreo fiscal y bancario.',
    ],
  },
];

export const LIVING_TIERS = [
  {
    id: 'alto',
    label: 'Nivel Alto',
    monthlyCr: 10000,
    monthlyLabel: '10.000 Cr / mes',
    color: '#e5b95c',
    badge: 'Élite y Lujo',
    summary:
      'Vives con lujos, rara vez realizas tareas cotidianas y puedes costear sirvientes o esclavos. Incluye grandes comerciantes, nobles medios, militares importantes y trabajadores de éxito.',
    perks: [
      'Residencia amplia o villa vigilada',
      'Banquetes, transporte privado y ocio selecto',
      'Acceso a medicina mágica y asesoría legal',
    ],
    sampleSplit: [
      { label: 'Vivienda y servicio', pct: 45 },
      { label: 'Comida y ocio', pct: 25 },
      { label: 'Seguridad y ahorro', pct: 30 },
    ],
  },
  {
    id: 'medio',
    label: 'Nivel Medio',
    monthlyCr: 3000,
    monthlyLabel: '3.000 Cr / mes',
    color: '#5fa9dc',
    badge: 'Estándar',
    summary:
      'Te da lo suficiente para pagar una renta digna, comida diaria, darte algún lujo material y mantener un pequeño ahorro mensual.',
    perks: [
      'Apartamento o casa modesta en barrio seguro',
      'Comidas regulares y entretenimiento ocasional',
      'Margen para equipo básico o imprevistos',
    ],
    sampleSplit: [
      { label: 'Renta y suministros', pct: 50 },
      { label: 'Comida y transporte', pct: 30 },
      { label: 'Ocio y ahorro', pct: 20 },
    ],
  },
  {
    id: 'bajo',
    label: 'Nivel Bajo',
    monthlyCr: 400,
    monthlyLabel: '< 400 Cr / mes',
    color: '#9b7b94',
    badge: 'Precario',
    summary:
      'Seguramente vivas en un refugio público o en la calle, aceptes trabajos sucios y acabes gastando lo poco que ganas en vicios o drogas. La sociedad suele repudiarte.',
    perks: [
      'Sin vivienda propia ni protección estable',
      'Alimentación irregular y riesgo sanitario alto',
      'Exposición constante al crimen de las Downtowns',
    ],
    sampleSplit: [
      { label: 'Supervivencia diaria', pct: 70 },
      { label: 'Refugio o peajes', pct: 20 },
      { label: 'Vicios / deudas', pct: 10 },
    ],
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: 'medicos',
    name: 'Servicios Médicos',
    icon: 'HeartPulse',
    items: [
      { id: 'transporte-medico', name: 'Transporte Médico', min: 1000, max: 5000, unit: 'por traslado' },
      { id: 'atencion-medica', name: 'Atención Médica', min: 100, max: 500, unit: 'por consulta (según uso de magia)' },
      { id: 'suministros-medicos', name: 'Suministros Médicos', min: 10, max: 200, unit: 'por lote' },
    ],
  },
  {
    id: 'hospedaje',
    name: 'Servicios de Hospedaje',
    icon: 'BedDouble',
    items: [
      { id: 'alojamientos', name: 'Alojamientos', min: 20, max: 1000, unit: 'por noche' },
      { id: 'servicios-alojamiento', name: 'Servicios Relacionados con el Alojamiento', min: 5, max: 100, unit: 'por servicio' },
    ],
  },
  {
    id: 'transporte',
    name: 'Servicios de Transporte',
    icon: 'Compass',
    items: [
      { id: 'transporte-terrestre', name: 'Transporte Terrestre', min: 50, max: 500, unit: 'por trayecto' },
      { id: 'transporte-maritimo', name: 'Transporte Marítimo', min: 500, max: 5000, unit: 'por travesía' },
      { id: 'transporte-especializado', name: 'Transporte Especializado', min: 2000, max: 20000, unit: 'por encargo' },
      { id: 'transporte-aereo', name: 'Transporte Aéreo', min: 10000, max: 100000, unit: 'por vuelo' },
    ],
  },
  {
    id: 'seguridad',
    name: 'Servicios de Seguridad y Protección',
    icon: 'ShieldCheck',
    items: [
      { id: 'seguridad-personal', name: 'Seguridad Personal', min: 4000, max: 200000, unit: 'por contrato' },
    ],
  },
  {
    id: 'comunicacion',
    name: 'Servicios de Comunicación y Tecnología',
    icon: 'Radio',
    items: [
      { id: 'telecomunicaciones', name: 'Telecomunicaciones', min: 300, max: 3000, unit: 'mensual' },
    ],
  },
  {
    id: 'entretenimiento',
    name: 'Servicios de Entretenimiento y Recreación',
    icon: 'Drama',
    items: [
      { id: 'actividades-recreativas', name: 'Actividades Recreativas', min: 10, max: 200, unit: 'por actividad' },
      { id: 'entretenimiento', name: 'Entretenimiento', min: 5, max: 100, unit: 'por evento' },
      { id: 'educacion-cultura', name: 'Educación y Cultura', min: 70, max: 700, unit: 'por curso / acceso' },
    ],
  },
  {
    id: 'alimentarios',
    name: 'Servicios Alimentarios',
    icon: 'Utensils',
    items: [
      { id: 'restauracion', name: 'Restauración', min: 8, max: 80, unit: 'por comida' },
    ],
  },
  {
    id: 'financieros',
    name: 'Servicios Financieros y Legales',
    icon: 'Scale',
    items: [
      { id: 'asesoria-financiera', name: 'Asesoría Financiera', min: 100, max: 1000, unit: 'por consulta' },
      { id: 'servicios-legales', name: 'Servicios Legales', min: 200, max: 2000, unit: 'por gestión' },
    ],
  },
  {
    id: 'especializados',
    name: 'Servicios Especializados',
    icon: 'Sparkles',
    items: [
      { id: 'servicios-funerarios', name: 'Servicios Funerarios', min: 200, max: 2000, unit: 'por rito' },
      { id: 'servicios-bienestar', name: 'Servicios de Bienestar', min: 50, max: 500, unit: 'por sesión' },
    ],
  },
  {
    id: 'logisticos',
    name: 'Servicios Logísticos y de Almacenamiento',
    icon: 'Package',
    items: [
      { id: 'logistica', name: 'Logística', min: 10, max: 100, unit: 'por envío' },
      { id: 'almacenamiento', name: 'Almacenamiento', min: 50, max: 500, unit: 'mensual' },
    ],
  },
  {
    id: 'personales',
    name: 'Servicios Personales',
    icon: 'User',
    items: [
      { id: 'cuidado-personal', name: 'Cuidado Personal', min: 10, max: 100, unit: 'por sesión' },
      { id: 'servicios-domesticos', name: 'Servicios Domésticos', min: 5, max: 50, unit: 'por servicio' },
    ],
  },
];

export const WEAPON_GROUPS = [
  {
    id: 'basicas',
    name: 'Armas Básicas',
    items: [
      { id: 'daga', name: 'Daga', min: 100, max: 500 },
      { id: 'espada-corta', name: 'Espada Corta', min: 500, max: 2000 },
      { id: 'maza', name: 'Maza', min: 300, max: 1500 },
      { id: 'lanza', name: 'Lanza', min: 200, max: 1000 },
      { id: 'arco-corto', name: 'Arco Corto', min: 400, max: 1500 },
      { id: 'flechas', name: 'Flechas (por docena)', min: 100, max: 300 },
    ],
  },
  {
    id: 'avanzadas',
    name: 'Armas Avanzadas',
    items: [
      { id: 'espada-larga', name: 'Espada Larga', min: 2000, max: 5000 },
      { id: 'hacha-batalla', name: 'Hacha de Batalla', min: 1500, max: 4000 },
      { id: 'martillo-guerra', name: 'Martillo de Guerra', min: 1000, max: 3000 },
      { id: 'ballesta', name: 'Ballesta', min: 2000, max: 5000 },
      { id: 'virotes', name: 'Virotes de Ballesta (por docena)', min: 200, max: 500 },
    ],
  },
  {
    id: 'especializadas',
    name: 'Armas Especializadas',
    items: [
      { id: 'espada-bastarda', name: 'Espada Bastarda', min: 5000, max: 10000 },
      { id: 'alabarda', name: 'Alabarda', min: 3000, max: 7000 },
      { id: 'arco-largo', name: 'Arco Largo', min: 2000, max: 6000 },
      { id: 'espada-duelo', name: 'Espada de Duelo', min: 3000, max: 8000 },
    ],
  },
];

export const ARMOR_GROUPS = [
  {
    id: 'ligeras',
    name: 'Armaduras Ligeras',
    items: [
      { id: 'cuero', name: 'Armadura de Cuero', min: 500, max: 2000 },
      { id: 'cuero-reforzado', name: 'Armadura de Cuero Reforzado', min: 1000, max: 3000 },
      { id: 'piel', name: 'Armadura de Piel', min: 300, max: 1500 },
    ],
  },
  {
    id: 'medias',
    name: 'Armaduras Medias',
    items: [
      { id: 'cota-mallas', name: 'Cota de Mallas', min: 2000, max: 6000 },
      { id: 'escamas', name: 'Armadura de Escamas', min: 3000, max: 8000 },
      { id: 'coraza', name: 'Coraza', min: 4000, max: 10000 },
    ],
  },
  {
    id: 'pesadas',
    name: 'Armaduras Pesadas',
    items: [
      { id: 'placas', name: 'Armadura de Placas', min: 10000, max: 30000 },
      { id: 'placas-completa', name: 'Armadura de Placas Completa', min: 20000, max: 50000 },
      { id: 'mitrilo', name: 'Armadura de Mitrilo', min: 50000, max: 100000 },
    ],
  },
  {
    id: 'accesorios',
    name: 'Accesorios y Complementos',
    items: [
      { id: 'escudo-madera', name: 'Escudo de Madera', min: 200, max: 1000 },
      { id: 'escudo-metal', name: 'Escudo de Metal', min: 1000, max: 3000 },
      { id: 'escudo-encantado', name: 'Escudo Encantado', min: 10000, max: 50000 },
      { id: 'yelmo', name: 'Yelmo', min: 500, max: 5000 },
      { id: 'botas-blindadas', name: 'Botas Blindadas', min: 1000, max: 4000 },
      { id: 'guanteletes', name: 'Guanteletes', min: 500, max: 3000 },
    ],
  },
];

export const REGIONAL_NOTES = [
  { region: 'Primordia', note: 'Crédito oficial y precios estables cerca de las Cuatro Ciudades Monumento. Reliquias y armaduras de calidad Alta/Maestra muy cotizadas.' },
  { region: 'Ciudades Unidas de Conectia (CUC)', note: 'Mayor variedad del mundo. Las HighTowns aplican tarifas de Ciudad Grande (×2); las Downtowns ofrecen gangas de calidad Chatarra o contrabando.' },
  { region: 'Northlands', note: 'Costas con crédito; en el interior solo metales y trueque. Transporte marítimo y suministros de abrigo suelen encarecerse.' },
  { region: 'Tribus del Vórtice', note: 'Sin bancos en el interior. Guías Vigías y Ojos de Estirge dominan el intercambio; tecnología externa casi sin valor práctico.' },
  { region: 'Unión Confederada de Maresmia', note: 'Fuerte mercado de logística naval, bienes de lujo y mercado negro amparado por casas comerciales.' },
  { region: 'Skylands', note: 'Ascender cuesta tarifas aéreas altísimas. Urboro y cristales raros reemplazan el lujo terrestre convencional.' },
];
