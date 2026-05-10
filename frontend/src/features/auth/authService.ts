import { api } from '../../api/axios';
import type { LoginCredentials, LoginResponse } from './types';

export const loginUser = async (credentials: LoginCredentials) : Promise<LoginResponse> => {
    // Hacemos la petición POST tipando la respuesta esperada
    const response = await api.post<LoginResponse>('/token/', credentials);

    // guardamos los tokens de forma segura en el almacenamiento del navegador
    localStorage.setItem('access_token', response.data.access);
    localStorage.setItem('refresh_token', response.data.refresh);

    return response.data;
};

export const logoutUser = () => {
    // Limpiamos los tokens para cerrar sesión
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    
    // Forzamos la redirección a la pantalla de login
    window.location.href = '/login';
};