import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { api } from '../../api/axios';

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  is_staff: boolean;
  rol: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  cargos: any[];
  refreshUser: () => Promise<void>;
  logout: () => void; 
}

export interface CargoDTO {
  id: number;
  nombre: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [cargos, setCargos] = useState<CargoDTO[]>([]);

  const loadCargos = async () => {
    try {
      // Especificamos que la API nos devuelve un array de objetos CargoDTO
      const response = await api.get<CargoDTO[]>('/users/cargos/');
      if (response.data && Array.isArray(response.data)) {
        setCargos(response.data);
      }
    } catch (error) {
      console.warn("No se pudieron cargar los cargos del servidor.", error);
    }
  };

  const refreshUser = async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setUser(null); // Si no existe el token eliminamos cualquier dato del usuario.
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.get<User>('/users/gestion-usuarios/me/');
      setUser(response.data);
    } catch (error) {
      console.error("Error cargando perfil", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // función centralizada de logout
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null); 
  };

  useEffect(() => {
    refreshUser();
  }, []);

  useEffect(() => {
    if (user) {
      loadCargos();
    }
  }, [user]);

  return (
    // Exponemos la función al resto de la app
    <AuthContext.Provider value={{ user, isLoading, cargos, refreshUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};