import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Login } from './features/auth/views/Login';
import { AccessControl } from './features/Access/AccessControl';
import { MembersDashboard } from './features/Members/MembersDashboard';
import { Registro } from './features/Members/Registro';
import { Pagos } from './features/Payments/Pagos';
import { Recibo } from './features/Payments/Recibo';
import { AdminStaffRegistration } from './features/Personal/AdminStaffRegistration';
import { AdminStaffManager } from './features/Personal/AdminStaffManager';
import { AdminLayout } from './components/AdminLayout';
import { MainLayout } from './components/MainLayout';
import { PaymentsDashboard } from './features/Payments/PaymentsDashboard';
import { StaffDashboard } from './features/Personal/StaffDashboard';
import { StaffRegistration } from './features/Personal/StaffRegistration';

const router = createBrowserRouter([
  {
    path: "/",
    // Redirección inicial
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "personal",
        element: <AdminStaffRegistration />
      },
      {
        path: "gestor",
        element: <AdminStaffManager />
      }
    ]
  },
  {
    /**
     * PATRÓN DE DISEÑO: Rutas Anidadas
     * Todo lo que esté dentro de 'children' se renderizará 
     * DENTRO del MainLayout (donde vive tu Sidebar).
     */
    element: <MainLayout />,
    children: [
      {
        path: "/access-control",
        element: <AccessControl />,
      },
      {
        path: "/members",
        element: <MembersDashboard />,
      },
      {
        path: "/registro",
        element: <Registro />,
      },
      {
        path: "/pagos",
        element: <PaymentsDashboard />,
      },
      {
        path: "/personal",
        element: <StaffDashboard />,
      },
      {
        path: "/personal/nuevo",
        element: <StaffRegistration />,
      },
      {
        path: "/recibo",
        element: <Recibo />,
      },
      // Aquí puedes seguir agregando /payments, /settings, etc.
    ]
  },
  {
    path: "*",
    element: <div className="p-10 text-center font-headline text-3xl">404 - Página no encontrada</div>,
  }
]);

function App() {
  return (
    <div className="app-container min-h-screen bg-surface-lowest">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;