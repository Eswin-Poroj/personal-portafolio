/**
 * 404 Not Found Page
 */

import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import './NotFoundPage.css';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 | Pagina no encontrada - Eswin Poroj',
    description: 'La pagina solicitada no existe. Regresa al inicio del portafolio de Eswin Poroj.',
  });

  return (
    <div className="not-found">
      <div className="container section">
        <div className="not-found-content">
          <h1 className="not-found-title">404</h1>
          <h2>Página no encontrada</h2>
          <p>Lo sentimos, la página que buscas no existe.</p>
          <Link to="/" className="btn-primary">
            Ir al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
