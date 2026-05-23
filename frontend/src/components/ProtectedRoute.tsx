// este componente interceptará la navegación, decodificará el token de acceso, permitiendo saber si es admin o recepcionista
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
    user_id: number;
    rol :  string;
    exp: number;
}

interface ProtectedRouteProps {
  allowedRoles?: string[]; //arreglo de roles permitidos (['supervisor', 'ejecutivo'])
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const token = localStorage.getItem('access_token');

  if (!token) { // si no hay token nos regresa al login
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode<DecodedToken>(token); 
    const currentTime = Date.now() / 1000;

    // Comprobamos si el token ya caducó
    if (decoded.exp < currentTime) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      return <Navigate to="/login" replace />; // redirije al login tambien
    }


    // Si la ruta es específica para ciertos roles y el del usuario no coincide con esos roles 
    if (allowedRoles && !allowedRoles.includes(decoded.rol)) {
      return <Navigate to="/access-control" replace />;
    }

    // Si pasó todas las reglas de seguridad, renderizamos la ruta solicitada
    return <Outlet />;
    
  } catch (error) {
    // Si alguien manipuló manualmente el token en el navegador y lo rompió
    localStorage.removeItem('access_token');
    return <Navigate to="/login" replace />;
  }
};