/**
 * Interface words (buttons, headings, labels). Portfolio content lives in
 * infrastructure/content; this file only holds the UI's own vocabulary.
 * `satisfies Record<Locale, Messages>` makes a missing key a build error.
 */

import type { Locale, Project } from '../../domain/portfolio';

export type SectionKey = 'experience' | 'projects' | 'about' | 'community' | 'contact';

/** Order of the sections on the page and in the navigation. */
export const SECTION_ORDER: SectionKey[] = ['experience', 'projects', 'about', 'community', 'contact'];

export interface Messages {
  htmlLang: string;
  skipToContent: string;
  /** Anchor id (in the page's language, so URLs read naturally) and navigation label. */
  sections: Record<SectionKey, { id: string; label: string }>;
  sectionsLabel: string;
  downloadCv: string;
  switchLanguage: { label: string; lang: Locale };
  chat: { online: string; replay: string; user: string; assistant: string };
  experience: string;
  projects: { title: string; stack: string; status: Record<Project['status'], string | null> };
  about: { title: string; languages: string; education: string; volunteering: string };
  community: { title: string; photos: string };
  contact: {
    title: string;
    lead: string;
    write: string;
    copy: string;
    copied: string;
    copyFailed: (email: string) => string;
  };
  footer: (name: string) => string;
  project: {
    back: string;
    stack: string;
    openSite: string;
    viewCode: string;
    private: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  notFound: { title: string; body: string; home: string; metaDescription: string };
}

export const messages = {
  es: {
    htmlLang: 'es',
    skipToContent: 'Saltar al contenido',
    sections: {
      experience: { id: 'experiencia', label: 'Experiencia' },
      projects: { id: 'proyectos', label: 'Proyectos' },
      about: { id: 'sobre-mi', label: 'Sobre mí' },
      community: { id: 'comunidad', label: 'Comunidad' },
      contact: { id: 'contacto', label: 'Contacto' },
    },
    sectionsLabel: 'Secciones',
    downloadCv: 'Descargar CV (en inglés)',
    switchLanguage: { label: 'English', lang: 'en' },
    chat: { online: 'en línea', replay: 'Repetir conversación', user: 'Usuario', assistant: 'Asistente' },
    experience: 'Experiencia',
    projects: { title: 'Proyectos', stack: 'Tecnologías', status: { live: 'En producción', finished: null } },
    about: { title: 'Sobre mí', languages: 'Idiomas', education: 'Formación', volunteering: 'Voluntariado.' },
    community: { title: 'Comunidad y reconocimientos', photos: 'Fotos' },
    contact: {
      title: 'Contacto',
      lead: '¿Tienes una vacante, un proyecto con IA o una charla para la comunidad? Escríbeme y te respondo en menos de 24 horas.',
      write: 'Escribir un correo',
      copy: 'Copiar correo',
      copied: 'Correo copiado',
      copyFailed: (email) => `No se pudo copiar. El correo es ${email}.`,
    },
    footer: (name) => `Diseñado y construido por ${name} con React y TypeScript.`,
    project: {
      back: 'Volver a todos los proyectos',
      stack: 'Tecnologías',
      openSite: 'Abrir el sitio',
      viewCode: 'Ver el código en GitHub',
      private: 'El código de este proyecto es privado. Escríbeme si quieres conocer más detalles.',
      notFoundTitle: 'Proyecto no encontrado',
      notFoundDescription: 'Este proyecto no existe o cambió de dirección.',
    },
    notFound: {
      title: 'Esta página no existe',
      body: 'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
      home: 'Volver al inicio',
      metaDescription: 'Esta dirección no existe. Vuelve al inicio para ver mi experiencia y proyectos.',
    },
  },
  en: {
    htmlLang: 'en',
    skipToContent: 'Skip to content',
    sections: {
      experience: { id: 'experience', label: 'Experience' },
      projects: { id: 'projects', label: 'Projects' },
      about: { id: 'about', label: 'About' },
      community: { id: 'community', label: 'Community' },
      contact: { id: 'contact', label: 'Contact' },
    },
    sectionsLabel: 'Sections',
    downloadCv: 'Download CV',
    switchLanguage: { label: 'Español', lang: 'es' },
    chat: { online: 'online', replay: 'Replay conversation', user: 'User', assistant: 'Assistant' },
    experience: 'Experience',
    projects: { title: 'Projects', stack: 'Technologies', status: { live: 'In production', finished: null } },
    about: { title: 'About', languages: 'Languages', education: 'Education', volunteering: 'Volunteering.' },
    community: { title: 'Community and awards', photos: 'Photos' },
    contact: {
      title: 'Contact',
      lead: 'Have a role, an AI project, or a talk for your community? Email me and I’ll reply within 24 hours.',
      write: 'Send an email',
      copy: 'Copy email',
      copied: 'Email copied',
      copyFailed: (email) => `Couldn’t copy. The address is ${email}.`,
    },
    footer: (name) => `Designed and built by ${name} with React and TypeScript.`,
    project: {
      back: 'Back to all projects',
      stack: 'Technologies',
      openSite: 'Open the site',
      viewCode: 'View the code on GitHub',
      private: 'The code for this project is private. Email me if you’d like to know more.',
      notFoundTitle: 'Project not found',
      notFoundDescription: 'This project doesn’t exist or has moved.',
    },
    notFound: {
      title: 'This page doesn’t exist',
      body: 'The link may be mistyped, or the page may have moved.',
      home: 'Go to the home page',
      metaDescription: 'This address doesn’t exist. Go to the home page to see my experience and projects.',
    },
  },
} satisfies Record<Locale, Messages>;
