# ADR-0001: Rediseño mobile-first y arquitectura limpia del portafolio

**Status:** Proposed
**Date:** 2026-12-28
**Deciders:** Eswin Poroj

## Context

El portafolio (React 19 + Vite + TypeScript) ya declaraba "Clean Architecture", pero en la práctica:

- **La capa de presentación dependía de infraestructura.** Seis componentes hacían `new XRepository()` directamente, así que la UI conocía la implementación concreta de los datos. La interfaz del dominio (`IRepositories`) existía, pero nadie la usaba como contrato.
- **No existía la capa `application/`** que pedían las propias instrucciones del proyecto. La lógica de negocio (orden, filtros, qué se destaca) vivía dentro de los componentes.
- **Latencia falsa.** Los repositorios añadían `setTimeout` de 50–150 ms a datos estáticos, y cada sección mostraba su propio spinner.
- **~6.500 líneas de CSS** repartidas en 16 archivos, con tokens duplicados, `@import` de fuentes que bloqueaba el render y mapas de iconos copiados entre Footer y Contacto.
- **Dependencias sobrantes:** `framer-motion` y `clsx` no se usaban; `fuse.js` hacía búsqueda difusa sobre 3 proyectos.
- **Contenido poco fiable:** enlaces de "demo" que apuntaban a un repo de estadística, fotos de eventos usadas como capturas de proyectos, textos sin tildes ("Anios", "disenado") e imágenes de más de 1 MB.
- **Visualmente genérico:** fondo crema + acento terracota + tarjetas redondeadas iguales, el patrón más común de los sitios generados.

Fuerzas: lo mantiene una sola persona, el sitio se visita sobre todo desde el móvil (enlaces de LinkedIn e Instagram), es contenido estático y debe poder pasar a una API o CMS sin reescribir la UI.

## Decision

1. **Mantener Vite + React SPA** y reorganizar el código en cuatro capas con una raíz de composición:

   ```
   src/
     domain/          entidades + puerto PortfolioRepository (sin React, sin datos)
     application/     casos de uso puros: getPortfolio, buildTimeline
     infrastructure/  content/*.ts + StaticPortfolioRepository (implementa el puerto)
     presentation/    páginas, secciones y componentes; solo conocen application/
     app/             container.ts (composición) + providers + router
   ```

   La regla de dependencias va hacia dentro: `presentation → application → domain ← infrastructure`. Solo `app/container.ts` importa infraestructura.

2. **Un único puerto `PortfolioRepository`** en lugar de seis interfaces. Para un portafolio, el agregado es "el portafolio", no seis tablas.

3. **Carga con `use()` de React 19 + Suspense.** El contenedor crea una sola promesa cacheada. Así no hay `useState` ni `useEffect` de carga en cada sección y queda un único límite de Suspense.

4. **Sistema visual "bosque"**: un solo tema oscuro verde bosque con acento jade y la tipografía Schibsted Grotesk, en CSS plano con tokens en `tokens.css`. En escritorio, una columna de presentación fija con navegación y una columna de contenido; en móvil, una sola columna. El elemento central es una conversación de ejemplo que ilustra el producto que construye Eswin. (Una primera versión, "Jaspe", con tipografía de póster, fue descartada por verse poco profesional.)

5. **Recortar el alcance de la UI:** quitar la búsqueda, los filtros, el formulario `mailto:`, el lightbox y el selector de tema. El contenido sale del CV de Eswin (diciembre de 2026).

## Options Considered

### Option A: Vite SPA con capas limpias (elegida)
| Dimension | Assessment |
|-----------|------------|
| Complexity | Low |
| Cost | Cero: el mismo hosting en Vercel |
| Scalability | Suficiente: el puerto permite cambiar a una API o CMS |
| Team familiarity | Alta: es el stack actual |

**Pros:** migración incremental, nada nuevo que aprender, se reutilizan las entidades.
**Cons:** sigue siendo client-side rendering, así que el HTML inicial está vacío para los crawlers que no ejecutan JS.

### Option B: Astro (estático, islas)
| Dimension | Assessment |
|-----------|------------|
| Complexity | Medium |
| Cost | Cero |
| Scalability | Excelente para contenido |
| Team familiarity | Baja |

**Pros:** HTML real por página (mejor SEO y LCP) y casi cero JS.
**Cons:** hay que reescribir el router y aprender otro framework; es demasiado cambio para una sola iteración.

### Option C: Next.js (App Router)
| Dimension | Assessment |
|-----------|------------|
| Complexity | Medium-High |
| Cost | Cero en Vercel |
| Scalability | Excelente |
| Team familiarity | Media |

**Pros:** SSG/ISR y metadatos por ruta.
**Cons:** sobredimensionado para seis secciones estáticas, con más superficie que mantener.

## Trade-off Analysis

El problema principal era el diseño y el acoplamiento, no el renderizado. Con A se resuelven ambos sin cambiar de framework. B sería mejor para SEO, y como el dominio y la aplicación quedan libres de React, migrar a Astro más adelante solo implicaría reescribir `presentation/`.

Usar un solo puerto en lugar de seis reduce la flexibilidad si algún día cada tipo de dato viene de una fuente distinta. Se acepta porque `StaticPortfolioRepository` puede delegar internamente en varias fuentes sin cambiar el contrato.

## Consequences

- **Más fácil:** cambiar el contenido (un archivo por tipo en `infrastructure/content/`), probar la lógica (funciones puras en `application/`) y cambiar la fuente de datos (una clase nueva y una línea en `container.ts`).
- **Más difícil:** nada relevante. El costo es aprender la regla de dependencias.
- **Revisar más adelante:** prerender o migrar a Astro si el SEO orgánico se vuelve una prioridad, y verificar las métricas de la experiencia en la fintech antes de publicarlas.

## Action Items

1. [x] Crear las capas `application/` y `app/container.ts`, y el puerto único.
2. [x] Migrar el contenido a `infrastructure/content/` y eliminar las latencias falsas.
3. [x] Implementar el sistema visual mobile-first.
4. [x] Exportar fotos reales a WebP sin metadatos (se eliminó el GPS).
5. [x] Quitar `framer-motion`, `clsx` y `fuse.js`.
6. [ ] Eswin: implementar `describeTenure()` en `application/tenure.ts`.
7. [x] Contenido actualizado desde el CV; se retiraron las métricas sin verificar.
8. [ ] Evaluar prerender (o Astro) para el SEO.

## Adenda (diciembre de 2026): versión en inglés

**Decisión:** el sitio se publica en español (`/`, `/proyectos/:slug`) y en inglés (`/en`, `/en/projects/:slug`). Los slugs son los mismos en los dos idiomas, para que el selector de idioma lleve siempre a la misma página.

| Opción | Ventaja | Problema |
|---|---|---|
| A. Un archivo de contenido completo por idioma | Fácil de leer | Fechas, URLs y stack duplicados que se desincronizan |
| **B. Datos una vez, textos `{ es, en }` (elegida)** | Una sola fuente de hechos. Si falta una traducción, el build falla | Los archivos de contenido son más largos |
| C. Librería i18n (react-i18next) | Plurales y formatos avanzados | Dependencia y archivos de claves para 2 idiomas y ~40 frases |

**Cómo queda en capas:**
- `domain` define `Locale` y el puerto `load(locale)`.
- `infrastructure` guarda el contenido bilingüe y entrega un `Portfolio` en un solo idioma.
- `application` formatea las fechas por idioma.
- `presentation/i18n` tiene los textos de la interfaz (`messages.ts`) y las URLs (`paths.ts`).
- `LocaleLayout` fija `<html lang>`, el canonical y los `hreflang` en cada ruta.
- `vercel.json` reescribe las rutas a `index.html`, para que `/en` y los enlaces profundos funcionen al recargar.
