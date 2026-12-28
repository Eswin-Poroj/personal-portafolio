import type { ContactLink } from '../../domain/portfolio';
import type { Text, TextList } from './localized';

/** Source of truth: Eswin's CV (English, December 2026). */
export const profile = {
  name: 'Eswin Poroj',
  role: { es: 'Tech Lead e ingeniero de IA', en: 'Tech Lead and AI Engineer' } satisfies Text,
  location: { es: 'Totonicapán, Guatemala', en: 'Totonicapán, Guatemala' } satisfies Text,
  tagline: {
    es: 'Construyo asistentes de IA que llevan servicios bancarios a WhatsApp.',
    en: 'I build AI assistants that bring banking services to WhatsApp.',
  } satisfies Text,
  about: {
    es: [
      'Soy Tech Lead en Carla, una fintech guatemalteca que lleva servicios bancarios a WhatsApp. En dos años pasé de practicante a liderar a 3 desarrolladores y a definir la arquitectura de una plataforma conversacional con IA que está en producción con las cooperativas MICOOPE.',
      'Trabajo con agentes de IA, RAG y sistemas backend en Python y TypeScript. Me importa que la arquitectura aguante: Clean Architecture, control de acceso con RBAC y ABAC, y revisiones de código con reglas claras.',
      'Fuera del trabajo fundé AI Builders GT, una comunidad para quienes construyen con IA en Guatemala. Antes de programar estudié mecánica de aviación, y mi idioma materno es el k’iche’.',
    ],
    en: [
      'I’m Tech Lead at Carla, a Guatemalan fintech that brings banking services to WhatsApp. In two years I went from intern to leading 3 developers and defining the architecture of an AI conversational platform, in production with MICOOPE credit unions.',
      'I work with AI agents, RAG, and backend systems in Python and TypeScript. I care about architecture that holds up: Clean Architecture, RBAC and ABAC access control, and code review with clear rules.',
      'Outside work I founded AI Builders GT, a community for people building with AI in Guatemala. Before software I studied aviation mechanics, and my first language is K’iche’.',
    ],
  } satisfies TextList,
  avatar: '/img/avatar.webp',
  cvUrl: '/cv/Eswin-Poroj-CV-EN.pdf',
  education: [
    {
      title: {
        es: 'Ingeniería en Sistemas de la Información y Ciencias de la Computación',
        en: 'Information Systems Engineering and Computer Science',
      },
      institution: 'Universidad Mariano Gálvez',
      period: { es: '2023 – dic 2027 (esperado)', en: '2023 – Dec 2027 (expected)' },
    },
    {
      title: {
        es: 'Desarrollo de aplicaciones móviles multiplataforma y desarrollo web con frameworks y bases de datos',
        en: 'Cross-Platform Mobile Application Development; Web Application Development with Frameworks and Databases',
      },
      institution: 'INTECAP',
      period: { es: '2024', en: '2024' },
    },
    {
      title: { es: 'Técnico en Mecánica de Aviación', en: 'Technical Diploma in Aviation Mechanics' },
      institution: 'Escuela Técnica Militar de Aviación',
      period: { es: '2019 – 2021', en: '2019 – 2021' },
      note: {
        es: 'Con práctica en la Fuerza Aérea Guatemalteca.',
        en: 'With an internship at the Guatemalan Air Force.',
      },
    },
  ] satisfies { title: Text; institution: string; period: Text; note?: Text }[],
  languages: [
    { name: { es: 'K’iche’', en: 'K’iche’' }, level: { es: 'nativo', en: 'native' } },
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'fluido', en: 'fluent' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'básico (A1)', en: 'basic (A1)' } },
  ] satisfies { name: Text; level: Text }[],
  volunteering: {
    es: 'Observador electoral en la segunda vuelta de 2023 con AGloJoven.',
    en: 'Election observer in Guatemala’s 2023 runoff, with AGloJoven.',
  } satisfies Text,
  contact: [
    { kind: 'email', label: { es: 'Correo', en: 'Email' }, handle: 'eswinstuardporojcastro@gmail.com', url: 'mailto:eswinstuardporojcastro@gmail.com' },
    { kind: 'linkedin', label: { es: 'LinkedIn', en: 'LinkedIn' }, handle: 'in/eswin-poroj', url: 'https://www.linkedin.com/in/eswin-poroj/' },
    { kind: 'github', label: { es: 'GitHub', en: 'GitHub' }, handle: 'Eswin-Poroj', url: 'https://github.com/Eswin-Poroj' },
    { kind: 'whatsapp', label: { es: 'WhatsApp', en: 'WhatsApp' }, handle: '+502 4867 6931', url: 'https://wa.me/50248676931' },
    { kind: 'x', label: { es: 'X', en: 'X' }, handle: '@PorojCastro', url: 'https://x.com/PorojCastro' },
  ] satisfies (Omit<ContactLink, 'label'> & { label: Text })[],
};
