import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { LocaleLayout } from '../presentation/components/LocaleLayout';
import { SiteLayout } from '../presentation/components/SiteLayout';
import HomePage from '../presentation/pages/HomePage';

// The home page ships in the main bundle (it is the first paint); the rest load on demand.
const ProjectPage = lazy(() => import('../presentation/pages/ProjectPage'));
const LegacyProjectRedirect = lazy(() => import('../presentation/pages/LegacyProjectRedirect'));
const NotFoundPage = lazy(() => import('../presentation/pages/NotFoundPage'));

/** The same pages for every language; only the URL words differ. */
function localeRoutes(projectSegment: string): RouteObject[] {
  return [
    { index: true, element: <HomePage /> },
    { path: `${projectSegment}/:slug`, element: <ProjectPage /> },
    { path: '*', element: <NotFoundPage /> },
  ];
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      {
        path: 'en',
        element: <LocaleLayout locale="en" />,
        children: localeRoutes('projects'),
      },
      {
        element: <LocaleLayout locale="es" />,
        children: [
          ...localeRoutes('proyectos'),
          // Old Spanish-site URLs still indexed by search engines: /projects/1, /projects/2, /projects/3
          { path: 'projects/:id', element: <LegacyProjectRedirect /> },
        ],
      },
    ],
  },
]);
