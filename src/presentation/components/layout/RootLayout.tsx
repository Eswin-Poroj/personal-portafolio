/**
 * Root Layout Component
 * Main layout with navigation and theme toggle
 */

import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { trackPageView } from '../../utils/analytics';

export function RootLayout() {
  const location = useLocation();

  useEffect(() => {
    const pagePath = `${location.pathname}${location.search}`;
    trackPageView(pagePath);
  }, [location.pathname, location.search]);

  return (
    <div className="root-layout">
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
