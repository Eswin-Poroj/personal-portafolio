import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { trackPageView } from '../../shared/analytics';

/** On navigation: jump to the #hash if there is one, otherwise to the top. */
function useScrollOnNavigate() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    trackPageView(`${pathname}${search}`);
  }, [pathname, search]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait one frame: the target may render right after a route change.
    const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(id);
  }, [pathname, hash]);
}

export function SiteLayout() {
  useScrollOnNavigate();

  return (
    <Suspense fallback={null}>
      <Outlet />
    </Suspense>
  );
}
