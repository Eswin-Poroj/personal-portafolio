import { RouterProvider } from 'react-router-dom';
import { DependenciesContext } from '../presentation/context/dependencies';
import { container } from './container';
import { router } from './router';

export function App() {
  return (
    <DependenciesContext value={container}>
      <RouterProvider router={router} />
    </DependenciesContext>
  );
}
