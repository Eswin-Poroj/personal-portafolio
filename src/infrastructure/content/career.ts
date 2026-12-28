import type { ChatDemo, Locale, YearMonth } from '../../domain/portfolio';
import type { ImageSource, Text, TextList } from './localized';

/** Source of truth: Eswin's CV (English, December 2026). Roles are oldest first. */
export const organizations: {
  id: string;
  name: string;
  url?: string;
  description: Text;
  roles: { title: Text; start: YearMonth; end?: YearMonth; highlights: TextList }[];
}[] = [
  {
    id: 'carla',
    name: 'Carla.money',
    url: 'https://carla.money',
    description: {
      es: 'Fintech guatemalteca que lleva servicios bancarios a WhatsApp.',
      en: 'Guatemalan fintech that brings banking services to WhatsApp.',
    },
    roles: [
      {
        title: { es: 'Practicante de desarrollo de software', en: 'Software Development Intern' },
        start: { year: 2024, month: 10 },
        end: { year: 2025, month: 2 },
        highlights: {
          es: ['Ascendido a junior después de 5 meses.'],
          en: ['Promoted to Junior after a 5-month internship.'],
        },
      },
      {
        title: { es: 'Desarrollador de software junior', en: 'Junior Software Developer' },
        start: { year: 2025, month: 2 },
        end: { year: 2025, month: 12 },
        highlights: {
          es: [
            'Integré las APIs de OpenAI con WhatsApp para que los usuarios actualizaran sus datos y pidieran préstamos chateando con el asistente.',
            'Desarrollé en TypeScript, Firebase y Flutter, con CI y pruebas automatizadas.',
          ],
          en: [
            'Integrated OpenAI APIs with WhatsApp so users could update their data and request loans by chatting with the assistant.',
            'Developed in TypeScript, Firebase, and Flutter, with CI and automated testing.',
          ],
        },
      },
      {
        title: { es: 'Ingeniero de software e IA', en: 'Software & AI Engineer' },
        start: { year: 2026, month: 1 },
        end: { year: 2026, month: 10 },
        highlights: {
          es: [
            'Construí una plataforma multi-tenant en WhatsApp para las cooperativas MICOOPE: apertura de cuentas, actualización de datos y solicitudes de crédito con firma digital.',
            'Implementé la capa de IA con modelos como Claude, flujos agénticos y RAG, y automaticé procesos con n8n y MCP.',
            'Diseñé APIs en NestJS y FastAPI con Clean Architecture, procesamiento asíncrono, PostgreSQL y Supabase, y control de acceso RBAC y ABAC.',
            'Desarrollé microservicios en AWS, como generación de imágenes en tiempo real.',
          ],
          en: [
            'Built a multi-tenant WhatsApp platform for MICOOPE credit unions: account opening, data updates, and credit applications with digital signature.',
            'Implemented the AI layer with models such as Claude, agentic workflows, and RAG, and automated processes with n8n and MCP.',
            'Designed NestJS and FastAPI APIs using Clean Architecture, asynchronous processing, PostgreSQL/Supabase, and RBAC/ABAC access control.',
            'Developed microservices on AWS, such as real-time image generation.',
          ],
        },
      },
      {
        title: { es: 'Tech Lead', en: 'Tech Lead' },
        start: { year: 2026, month: 10 },
        highlights: {
          es: [
            'Lidero a 3 desarrolladores con Scrum: guío, reviso y delego el trabajo técnico.',
            'Defino la arquitectura del sistema, qué sale a producción y el ritmo de releases.',
            'Lideré la parte técnica de llevar a producción GUAMI, el asistente de WhatsApp de MICOOPE, como lanzamiento interno.',
            'Establecí reglas para los pull requests con GitHub rulesets y un repositorio central de reglas.',
          ],
          en: [
            'Lead 3 developers under Scrum: guide, review, and delegate technical work.',
            'Define the system architecture, what ships to production, and the release cadence.',
            'Led the technical side of taking GUAMI, MICOOPE’s WhatsApp assistant, to production as an internal launch.',
            'Set pull request rules using GitHub rulesets and a central rules repository.',
          ],
        },
      },
    ],
  },
  {
    id: 'ai-builders-gt',
    name: 'AI Builders GT',
    url: 'https://ai-builders-gt.vercel.app',
    description: {
      es: 'Comunidad para quienes construyen con IA en Guatemala.',
      en: 'A community for people building with AI in Guatemala.',
    },
    roles: [
      {
        title: { es: 'Fundador', en: 'Founder' },
        start: { year: 2026, month: 7 },
        highlights: {
          es: [
            'Organicé el primer summit y hackathon de IA de la comunidad, el 19 y 20 de septiembre de 2026, con más de 40 asistentes. Conseguí alianzas, sedes y logística.',
            'Coordino una serie semanal de charlas los martes, con 15 participantes en promedio.',
          ],
          en: [
            'Organized the community’s first AI summit and hackathon (September 19–20, 2026), with more than 40 attendees, and secured partnerships, venues, and logistics.',
            'Run a weekly Tuesday talk series averaging 15 participants.',
          ],
        },
      },
    ],
  },
];

export const awards: { id: string; title: Text; detail: Text; date: YearMonth }[] = [
  {
    id: 'worldskills',
    title: { es: 'Campeón nacional de WorldSkills 2024', en: 'National Champion, WorldSkills 2024' },
    detail: {
      es: 'Medalla de oro en Desarrollo de Aplicaciones Multiplataforma, en la competencia nacional organizada por INTECAP.',
      en: 'Gold medal in Cross-Platform Application Development at Guatemala’s national competition, organized by INTECAP.',
    },
    date: { year: 2024 },
  },
  {
    id: 'devfest',
    title: { es: 'Speaker en Google DevFest 2025', en: 'Speaker, Google DevFest 2025' },
    detail: { es: 'Charla “RAG en Agentes de AI”.', en: 'Talk: “RAG en Agentes de AI” (RAG in AI Agents).' },
    date: { year: 2025 },
  },
];

export const gallery: ImageSource[] = [
  {
    src: '/img/aibuilders-grupo',
    ratio: 4 / 3,
    alt: { es: 'Foto grupal de los asistentes de AI Builders Xela 2026', en: 'Group photo of AI Builders Xela 2026 attendees' },
    caption: {
      es: 'AI Builders Xela 2026: el summit y hackathon que organicé, con más de 40 asistentes.',
      en: 'AI Builders Xela 2026: the summit and hackathon I organized, with more than 40 attendees.',
    },
  },
  {
    src: '/img/devfest-sala',
    ratio: 3 / 4,
    alt: { es: 'Eswin Poroj presentando su charla en DevFest Xela 2025', en: 'Eswin Poroj giving his talk at DevFest Xela 2025' },
    caption: {
      es: 'Mi charla sobre RAG en agentes de IA en DevFest Xela 2025.',
      en: 'My talk on RAG in AI agents at DevFest Xela 2025.',
    },
  },
  {
    src: '/img/aibuilders-hackathon',
    ratio: 4 / 3,
    alt: { es: 'Equipos trabajando con sus laptops durante el hackathon', en: 'Teams working on their laptops during the hackathon' },
    caption: { es: 'Equipos construyendo durante el hackathon.', en: 'Teams building during the hackathon.' },
  },
];

export const skills: { name: Text; items: TextList }[] = [
  {
    name: { es: 'IA', en: 'AI' },
    items: {
      es: ['LLMs', 'Agentes de IA', 'RAG', 'MCP', 'Claude', 'OpenAI', 'Claude Code', 'n8n'],
      en: ['LLMs', 'AI agents', 'RAG', 'MCP', 'Claude', 'OpenAI', 'Claude Code', 'n8n'],
    },
  },
  {
    name: { es: 'Backend y móvil', en: 'Backend and mobile' },
    items: {
      es: ['Python', 'FastAPI', 'TypeScript', 'NestJS', 'PostgreSQL', 'Flutter'],
      en: ['Python', 'FastAPI', 'TypeScript', 'NestJS', 'PostgreSQL', 'Flutter'],
    },
  },
  {
    name: { es: 'Arquitectura y nube', en: 'Architecture and cloud' },
    items: {
      es: ['Clean Architecture', 'SOLID', 'Microservicios', 'AWS'],
      en: ['Clean Architecture', 'SOLID', 'Microservices', 'AWS'],
    },
  },
  {
    name: { es: 'Prácticas', en: 'Practices' },
    items: {
      es: ['Scrum', 'Code review', 'Pruebas unitarias', 'CI', 'Git y GitHub'],
      en: ['Scrum', 'Code review', 'Unit testing', 'CI', 'Git and GitHub'],
    },
  },
];

/**
 * An illustrative conversation, not a screenshot: it shows the kind of flow
 * Eswin built (credit application with digital signature) without client data.
 */
export const demo: Record<Locale, ChatDemo> = {
  es: {
    title: 'Asistente de la cooperativa',
    caption: 'Ilustración de un flujo que construí: una solicitud de crédito con firma digital, completa dentro del chat.',
    messages: [
      { from: 'user', text: 'Hola, quiero solicitar un crédito' },
      { from: 'assistant', text: 'Con gusto. Primero confirmo tu identidad: envíame una foto de tu DPI, por favor.' },
      { from: 'user', text: 'Foto del DPI enviada' },
      { from: 'assistant', text: 'Tus datos coinciden. Preparé tu solicitud. ¿La firmas desde aquí?' },
      { from: 'event', text: 'Solicitud firmada digitalmente' },
    ],
  },
  en: {
    title: 'Credit union assistant',
    caption:
      'An illustration of a flow I built: a credit application with digital signature, completed entirely in the chat. The real assistant speaks Spanish; this is a translation.',
    messages: [
      { from: 'user', text: 'Hi, I’d like to apply for a loan' },
      { from: 'assistant', text: 'Happy to help. First I need to confirm your identity: please send a photo of your ID.' },
      { from: 'user', text: 'ID photo sent' },
      { from: 'assistant', text: 'Your details match. I’ve prepared your application. Would you like to sign it here?' },
      { from: 'event', text: 'Application signed digitally' },
    ],
  },
};
