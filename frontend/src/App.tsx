import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { Login } from './features/auth/views/Login';
import { PasswordRecovery } from './features/auth/views/PasswordRecovery';
import { NuevaContrasena } from './features/auth/views/NuevaContrasena';
import { AccessControl } from './features/Access/AccessControl';
import { MembersDashboard } from './features/Members/MembersDashboard';
import { Registro } from './features/Members/Registro';
import { EditClients } from './features/Members/EditClients';
import { Pagos } from './features/Payments/Pagos';
import { Recibo } from './features/Payments/Recibo';
import { AdminStaffRegistration } from './features/Personal/AdminStaffRegistration';
import { AdminStaffManager } from './features/Personal/AdminStaffManager';
import { AdminLayout } from './components/AdminLayout';
import { MainLayout } from './components/MainLayout';
import { PaymentsDashboard } from './features/Payments/PaymentsDashboard';
import { NuevoPago } from './features/Payments/NuevoPago';
import { StaffDashboard } from './features/Personal/StaffDashboard';
import { StaffRegistration } from './features/Personal/StaffRegistration';
import { EditStaff } from './features/Personal/EditStaff';
import { Settings } from './features/Settings/Settings';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './features/auth/AuthContext';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/password-recovery",
    element: <PasswordRecovery />,
  },
  {
    path: "/nueva-contrasena",
    element: <NuevaContrasena />,
  },
  {
    
    element: <ProtectedRoute allowedRoles={['supervisor']} />, // permisos para el supervisor
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { path: "personal", element: <AdminStaffRegistration /> },
          { path: "gestor", element: <AdminStaffManager /> },
          { path: "settings", element: <Settings /> }
        ]
      }
    ]
  },
  {
    
    element: <ProtectedRoute  allowedRoles={['operativo', 'supervisor']}/>, // permisos para recepcionista y supervisor
    children: [
      {
        path: "/", 
        element: <MainLayout />,
        children: [
          { path: "access-control", element: <AccessControl /> },
          { path: "members", element: <MembersDashboard /> },
          { path: "registro", element: <Registro /> },
          { path: "members/editar/:codigo", element: <EditClients /> },
          { path: "pagos", element: <PaymentsDashboard /> },
          { path: "pagos/nuevo", element: <NuevoPago /> },
          { path: "personal", element: <StaffDashboard /> },
          { path: "personal/nuevo", element: <StaffRegistration /> },
          { path: "personal/editar/:id", element: <EditStaff /> },
          { path: "recibo", element: <Recibo /> },
          { path: "settings", element: <Settings /> },
        ]
      }
    ]
  },
  {
    path: "*",
    element: <div className="p-10 text-center font-headline text-3xl">404 - Página no encontrada</div>,
  }
]);
function App() {
  return (
      <AuthProvider>
        <div className="app-container min-h-screen bg-surface-lowest">
          <RouterProvider router={router} />
        </div>
      </AuthProvider>
    
  );
}

export default App;