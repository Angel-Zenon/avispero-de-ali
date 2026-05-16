import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../../api/axios';

interface User {
    id : number;
    first_name : string;
    last_name : string;
    email : string;
    is_staff: boolean;
    // TODO: Agregar campo de fotografia para mostrarla en el perfil
}

interface  AuthContextType {
    user: User | null;
    isLoading: boolean;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const refreshUser = async () => {
        const token = localStorage.getItem('access_token');
        if (!token) {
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

    useEffect(() => {
        refreshUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, isLoading, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return context;
};