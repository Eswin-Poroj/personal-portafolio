// Base styles first: component CSS imported later must be able to override them.
import './presentation/styles/tokens.css';
import './presentation/styles/base.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { initAnalytics } from './shared/analyticsProvider';

initAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
