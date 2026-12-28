import { Navigate, useParams } from 'react-router-dom';
import { usePortfolio } from '../context/dependencies';
import { paths } from '../i18n/paths';

/** /projects/1 (old Spanish-site URL) → /proyectos/plataforma-whatsapp-micoope, so indexed links keep working. */
export default function LegacyProjectRedirect() {
  const { id = '' } = useParams();
  const project = usePortfolio().findProjectByLegacyId(id);
  return <Navigate to={project ? paths.project('es', project.slug) : paths.section('es', 'proyectos')} replace />;
}
