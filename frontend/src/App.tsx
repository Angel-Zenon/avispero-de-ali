import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Login } from './features/auth/views/Login';
import { AccessControl } from './features/Access/AccessControl';

// 1. Definimos las rutas de la aplicación
const router = createBrowserRouter([
  {
    path: "/",
    // Si entran a la raíz, los mandamos al Login por ahora
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/access-control",
    element: <AccessControl />,
  },
  {
    // Ruta para manejar errores 404 (Opcional)
    path: "*",
    element: <div className="p-10 text-center font-headline text-3xl">404 - Página no encontrada</div>,
  }
]);

function App() {
  return (
    /**
     * El RouterProvider es el encargado de renderizar la página 
     * correcta basándose en la URL actual.
     */
    <div className="app-container min-h-screen">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;