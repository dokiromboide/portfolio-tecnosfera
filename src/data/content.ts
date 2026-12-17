// Todo el texto editable del sitio vive aquí.
// Cambia un precio o una descripción en este archivo y se actualiza en Servicios, Cotizador y Contacto.

/* ---------------- Servicios ---------------- */
export type ServiceId = 'web' | 'tienda' | 'automatizacion' | 'seo' | 'soporte'

export interface Service {
  id: ServiceId
  code: string // abreviatura de 3 letras para el cotizador
  name: string
  tag: 'WEB' | 'SISTEMAS' | 'MARKETING' | 'SOPORTE'
  pitch: string
  includes: string[]
  priceFrom: number // COP
  unit: '' | '/ mes'
  weeks: [number, number] // plazo típico en semanas ([0, 0] = servicio mensual)
}

// Precios "desde" en COP, por debajo del promedio de agencias en Colombia (fuentes en el README).
export const SERVICES: Service[] = [
  {
    id: 'web',
    code: 'WEB',
    name: 'Página web',
    tag: 'WEB',
    pitch: 'Tu negocio presentable y fácil de encontrar: rápida en el celular, con WhatsApp y formulario de contacto.',
    includes: ['Landing o sitio de hasta 5 secciones', 'Diseño a medida, no plantilla', 'Formulario y botón de WhatsApp', 'SEO básico y vista previa al compartir', 'Publicación gratis en Cloudflare'],
    priceFrom: 900000,
    unit: '',
    weeks: [2, 4],
  },
  {
    id: 'tienda',
    code: 'TND',
    name: 'Tienda online',
    tag: 'WEB',
    pitch: 'Vende por internet sin pagarle comisión a un marketplace por cada venta.',
    includes: ['Catálogo con filtros', 'Carrito y pagos en línea (Wompi, Mercado Pago)', 'Pedidos por WhatsApp o correo', 'Capacitación para cargar productos'],
    priceFrom: 2500000,
    unit: '',
    weeks: [4, 8],
  },
  {
    id: 'automatizacion',
    code: 'AUT',
    name: 'Automatización y sistemas a medida',
    tag: 'SISTEMAS',
    pitch: 'Lo que hoy haces a mano en hojas de cálculo, convertido en un sistema que trabaja solo.',
    includes: ['Diagnóstico del proceso', 'Scripts, bots o panel web a medida', 'Integración con tus herramientas (CRM, hojas, correo)', 'Documentación y entrega del código'],
    priceFrom: 1200000,
    unit: '',
    weeks: [2, 6],
  },
  {
    id: 'seo',
    code: 'SEO',
    name: 'SEO local y Google Maps',
    tag: 'MARKETING',
    pitch: 'Que te encuentren cuando buscan lo que vendes en tu ciudad.',
    includes: ['Perfil de Google Business optimizado', 'Palabras clave locales', 'Mejoras técnicas al sitio', 'Informe mensual en lenguaje claro'],
    priceFrom: 500000,
    unit: '/ mes',
    weeks: [0, 0],
  },
  {
    id: 'soporte',
    code: 'SOP',
    name: 'Soporte y mantenimiento',
    tag: 'SOPORTE',
    pitch: 'Tu sitio siempre en línea, seguro y al día, sin preocuparte por la parte técnica.',
    includes: ['Respaldos y actualizaciones', 'Monitoreo de disponibilidad', 'Cambios menores cada mes', 'Soporte por WhatsApp'],
    priceFrom: 150000,
    unit: '/ mes',
    weeks: [0, 0],
  },
]

export const formatCOP = (n: number) => '$' + Math.round(n).toLocaleString('es-CO')

/* ---------------- Proyectos ---------------- */
export interface Project {
  tag: string
  name: string
  problem: string
  solution: string
  tech: string[]
  result: string
  link?: { label: string; href: string }
}

export const PROJECTS: Project[] = [
  {
    tag: 'PROYECTO PROPIO · IA',
    name: 'Reflex Brain',
    problem: 'Los asistentes de IA olvidan todo al cerrar la sesión: repiten errores y hay que explicarles el contexto una y otra vez.',
    solution: 'Una memoria persistente en forma de grafo de conocimiento. Guarda conversaciones, procedimientos y lecciones aprendidas, y los agentes la consultan con búsqueda semántica antes de actuar.',
    tech: ['PYTHON', 'SQLITE', 'FAISS', 'GRAPHRAG', 'MCP'],
    result: 'En uso diario en mi propio flujo de trabajo, conectado a varios agentes por MCP.',
    link: { label: 'VER MI GITHUB', href: 'https://github.com/dokiromboide' },
  },
  {
    tag: 'PROYECTO PROPIO · AUTOMATIZACIÓN',
    name: 'Automatización de SIM cards',
    problem: 'Gestionar SIM cards una por una era un trabajo manual, lento y propenso a errores.',
    solution: 'Un flujo automatizado que ejecuta las tareas repetitivas y deja registro de cada operación.',
    tech: ['PYTHON', 'AUTOMATIZACIÓN'],
    result: 'Un proceso de horas convertido en una tarea que corre sola.',
  },
  {
    tag: 'CLIENTE · SITIO CORPORATIVO',
    name: 'Sitio web para una constructora',
    problem: 'La empresa necesitaba mostrar sus proyectos y noticias con una imagen profesional.',
    solution: 'Sitio con página de inicio, secciones de proyectos y noticias y diseño responsive, entregado con documentación técnica.',
    tech: ['REACT', 'TYPESCRIPT', 'VITE', 'TAILWIND', 'REACT ROUTER'],
    result: 'Entregado listo para publicar, con diagramas de arquitectura y documentación.',
  },
]

/* ---------------- Cómo trabajo ---------------- */
export const STEPS = [
  { n: '01', t: 'Diagnóstico gratis', d: 'Me cuentas qué te frena. Reviso tu sitio o tu proceso y te digo qué haría, aunque no me contrates.' },
  { n: '02', t: 'Propuesta clara', d: 'Alcance, precio y fechas por escrito antes de empezar. Sin letra pequeña ni cobros sorpresa.' },
  { n: '03', t: 'Construcción visible', d: 'Avances cada semana en un enlace que puedes abrir desde el celular. Ves el proyecto crecer.' },
  { n: '04', t: 'Entrega y acompañamiento', d: 'Publico, te explico cómo usarlo y te entrego el código y los accesos. Todo queda a tu nombre.' },
]

/* ---------------- Sobre mí ---------------- */
export const ABOUT = {
  name: 'Jesús Manuel Caicedo',
  initials: 'JC',
  role: 'FUNDADOR · DESARROLLADOR FULL STACK · GESTOR DE PROYECTOS',
  paragraphs: [
    'Soy ingeniero informático en formación y fundé Tecnosfera para que las pymes tengan la misma tecnología que usan las empresas grandes, sin pagar precios de agencia.',
    'He construido sitios con React y TypeScript para empresas reales, sistemas en Python y FastAPI, y herramientas propias de automatización e inteligencia artificial. Me formé en gerencia de proyectos con el marco PMI, así que cada proyecto tiene alcance, cronograma y entregables claros.',
  ],
  facts: [
    { k: 'FORMACIÓN', v: 'Ingeniería Informática · Colegio Mayor del Cauca' },
    { k: 'GESTIÓN', v: 'Diplomado en Gerencia de Proyectos (PMI) · Pontificia Universidad Javeriana' },
    { k: 'IA', v: 'Bootcamp en Inteligencia Artificial · Talento Tech' },
    { k: 'STACK', v: 'React · TypeScript · Python · FastAPI · Node.js · PostgreSQL' },
    { k: 'UBICACIÓN', v: 'Colombia · trabajo remoto con todo el país' },
  ],
}

/* ---------------- Preguntas frecuentes ---------------- */
export const FAQ = [
  { q: '¿Cuánto tarda una página web?', a: 'Una landing está lista en 2 a 4 semanas; un sitio de varias secciones o una tienda, entre 4 y 8. El plazo exacto queda escrito en la propuesta.' },
  { q: '¿Cómo se paga?', a: 'Se acuerda por escrito antes de empezar. Lo normal es un anticipo y el resto por entregas, a medida que apruebas cada avance.' },
  { q: '¿Tengo que pagar hosting cada mes?', a: 'En la mayoría de sitios no: los publico en Cloudflare, que es gratis para páginas como estas. Solo pagas el dominio propio (.com o .co) si lo quieres, directamente al proveedor y a tu nombre.' },
  { q: '¿Puedo hacer cambios después?', a: 'Sí. El código y los accesos son tuyos. Puedes pedir ajustes puntuales o tomar el plan de soporte mensual.' },
  { q: '¿Trabajas solo con negocios de tu ciudad?', a: 'No. Trabajo de forma remota con negocios de toda Colombia; las reuniones son por videollamada o WhatsApp.' },
  { q: '¿La auditoría gratis tiene letra pequeña?', a: 'No. Te envío un informe corto con lo que encontré y lo que haría. Si quieres que lo haga yo, te paso una propuesta; si no, el informe es tuyo igual.' },
]
