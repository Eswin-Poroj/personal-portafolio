import type { Project } from '../../domain/portfolio';
import type { ImageSource, Text, TextList } from './localized';

export type ProjectSource = Omit<Project, 'title' | 'context' | 'summary' | 'body' | 'distinction' | 'image'> & {
  title: Text;
  context: Text;
  summary: Text;
  body: TextList;
  distinction?: Text;
  image?: ImageSource;
};

/**
 * Facts come from the CV and public repos. A project without a real image has none.
 * The order of this array is the order on the site: strongest work first.
 * Slugs are shared by both languages, so a link works whichever version you are on.
 */
export const projects: ProjectSource[] = [
  {
    slug: 'plataforma-whatsapp-micoope',
    legacyId: '1',
    title: { es: 'Plataforma de WhatsApp para MICOOPE', en: 'WhatsApp platform for MICOOPE' },
    context: { es: 'Carla.money', en: 'Carla.money' },
    summary: {
      es: 'Apertura de cuentas, actualización de datos y créditos con firma digital, todo desde el chat, para varias cooperativas a la vez.',
      en: 'Account opening, data updates, and loans with digital signature, all inside the chat, for many credit unions at once.',
    },
    body: {
      es: [
        'Plataforma multi-tenant en WhatsApp para las cooperativas MICOOPE. Los asociados abren cuentas, actualizan sus datos y solicitan créditos con firma digital sin salir de la conversación.',
        'La capa de IA usa modelos como Claude, flujos agénticos y RAG, con procesos automatizados en n8n y MCP. Las APIs están en NestJS y FastAPI con Clean Architecture, procesamiento asíncrono, PostgreSQL y Supabase, y control de acceso RBAC y ABAC.',
        'Como Tech Lead, lideré la parte técnica de llevar a producción GUAMI, el asistente de WhatsApp de MICOOPE.',
      ],
      en: [
        'A multi-tenant WhatsApp platform for MICOOPE credit unions. Members open accounts, update their data, and apply for loans with digital signature without leaving the conversation.',
        'The AI layer uses models such as Claude, agentic workflows, and RAG, with processes automated in n8n and MCP. The APIs are built in NestJS and FastAPI with Clean Architecture, asynchronous processing, PostgreSQL/Supabase, and RBAC/ABAC access control.',
        'As Tech Lead, I led the technical side of taking GUAMI, MICOOPE’s WhatsApp assistant, to production.',
      ],
    },
    stack: ['NestJS', 'FastAPI', 'Claude', 'RAG', 'n8n', 'MCP', 'PostgreSQL', 'Supabase', 'AWS'],
    date: { year: 2026 },
    status: 'live',
  },
  {
    slug: 'ai-builders-xela-2026',
    title: { es: 'AI Builders Xela 2026', en: 'AI Builders Xela 2026' },
    context: { es: 'AI Builders GT', en: 'AI Builders GT' },
    summary: {
      es: 'El primer summit y hackathon de IA de la comunidad: más de 40 asistentes en dos días.',
      en: 'The community’s first AI summit and hackathon: more than 40 attendees over two days.',
    },
    body: {
      es: [
        'Organicé el Building with AI Summit y el Grokbot Hackathon, el 19 y 20 de septiembre de 2026 en la Universidad Mesoamericana de Quetzaltenango. Conseguí alianzas, sedes y logística, y reunimos a más de 40 asistentes.',
        'También construí el sitio de la comunidad en TypeScript sobre PostgreSQL.',
      ],
      en: [
        'I organized the Building with AI Summit and the Grokbot Hackathon on September 19–20, 2026, at Universidad Mesoamericana in Quetzaltenango. I secured partnerships, venues, and logistics, and we brought together more than 40 attendees.',
        'I also built the community website in TypeScript on PostgreSQL.',
      ],
    },
    stack: ['TypeScript', 'PostgreSQL'],
    date: { year: 2026, month: 9 },
    status: 'finished',
    repoUrl: 'https://github.com/Eswin-Poroj/ai-builders-gt',
    liveUrl: 'https://ai-builders-gt.vercel.app',
    image: {
      src: '/img/aibuilders-grupo',
      ratio: 4 / 3,
      alt: { es: 'Foto grupal de AI Builders Xela 2026', en: 'Group photo of AI Builders Xela 2026' },
    },
  },
  {
    slug: 'logistock',
    title: { es: 'LogiStock', en: 'LogiStock' },
    context: { es: 'Universidad Mariano Gálvez', en: 'Universidad Mariano Gálvez' },
    summary: {
      es: 'Inventario, logística y despacho, con una API documentada en OpenAPI y colas para los procesos largos.',
      en: 'Inventory, logistics, and dispatch, with an OpenAPI-documented API and queues for long-running jobs.',
    },
    body: {
      es: [
        'Sistema de inventario, logística y despacho para el curso Análisis de Sistemas II.',
        'La API está en NestJS con contrato OpenAPI, usa colas con BullMQ y Redis, y guarda los datos en PostgreSQL (Supabase) con migraciones versionadas para el stock reservado, las cotizaciones, el SKU automático y los ajustes que requieren aprobación. El frontend usa React con Vite.',
      ],
      en: [
        'An inventory, logistics, and dispatch system built for the Systems Analysis II course.',
        'The API is built in NestJS with an OpenAPI contract, uses BullMQ and Redis queues, and stores data in PostgreSQL (Supabase) with versioned migrations for reserved stock, quotes, automatic SKUs, and adjustments that need approval. The frontend uses React with Vite.',
      ],
    },
    stack: ['NestJS', 'React', 'TypeScript', 'PostgreSQL', 'BullMQ', 'Redis'],
    date: { year: 2026, month: 10 },
    status: 'finished',
    repoUrl: 'https://github.com/Eswin-Poroj/LogiStock',
  },
  {
    slug: 'agente-rag',
    legacyId: '3',
    title: { es: 'RAG en agentes de IA', en: 'RAG in AI agents' },
    context: { es: 'Google DevFest', en: 'Google DevFest' },
    summary: {
      es: 'Cómo darle a un agente conocimiento propio recuperado de una base vectorial, presentado como charla.',
      en: 'How to give an agent its own knowledge, retrieved from a vector database, presented as a talk.',
    },
    body: {
      es: [
        'Charla “RAG en Agentes de AI” en Google DevFest 2025. Mostré cómo los documentos se convierten en embeddings, se guardan en una base vectorial y se recuperan en cada pregunta para darle al modelo el contexto que necesita.',
      ],
      en: [
        'My talk “RAG en Agentes de AI” (RAG in AI Agents) at Google DevFest 2025. I showed how documents become embeddings, are stored in a vector database, and are retrieved on every question to give the model the context it needs.',
      ],
    },
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'OpenAI'],
    date: { year: 2025 },
    status: 'finished',
    image: {
      src: '/img/devfest-sala',
      ratio: 3 / 4,
      alt: { es: 'Eswin Poroj presentando en DevFest Xela 2025', en: 'Eswin Poroj presenting at DevFest Xela 2025' },
    },
  },
  {
    slug: 'app-worldskills',
    legacyId: '2',
    title: { es: 'App campeona de WorldSkills', en: 'WorldSkills gold-medal app' },
    context: { es: 'WorldSkills Guatemala', en: 'WorldSkills Guatemala' },
    summary: {
      es: 'La aplicación multiplataforma con la que gané la medalla de oro nacional.',
      en: 'The cross-platform app that won me the national gold medal.',
    },
    body: {
      es: [
        'Aplicación construida durante la competencia nacional de WorldSkills 2024, organizada por INTECAP, en Desarrollo de Aplicaciones Multiplataforma. Obtuvo la medalla de oro.',
        'Está hecha en Flutter con Firebase.',
      ],
      en: [
        'An app built during the WorldSkills 2024 national competition, organized by INTECAP, in Cross-Platform Application Development. It won the gold medal.',
        'It is built with Flutter and Firebase.',
      ],
    },
    stack: ['Flutter', 'Dart', 'Firebase'],
    date: { year: 2024 },
    status: 'finished',
    distinction: { es: 'Medalla de oro', en: 'Gold medal' },
  },
];
