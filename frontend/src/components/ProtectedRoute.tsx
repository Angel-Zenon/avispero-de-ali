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

    if (!token) { 
        return <Navigate to="/login" replace />;
    }

    try {
        const decoded = jwtDecode<DecodedToken>(token); 
        const currentTime = Date.now() / 1000;
        // corroboramos que no haya caducado
        if (decoded.exp < currentTime) {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            return <Navigate to="/login" replace />; 
        }

        if (allowedRoles && allowedRoles.length > 0) {
            const rolesPermitidosMinusculas = allowedRoles.map(role => role.toLowerCase());
            const usuarioRolMinusculas = decoded.rol.toLowerCase();

            // Si el rol del usuario no está dentro de los permitidos
            if (!rolesPermitidosMinusculas.includes(usuarioRolMinusculas)) {
                return <Navigate to="/login" replace />;
            }
        }

        
        return <Outlet />;
        
    } catch (error) {
        // Si el token está corrupto o mal estructurado
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return <Navigate to="/login" replace />;
    }
};