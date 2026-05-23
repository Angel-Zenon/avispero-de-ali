import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Intercepcion de peticiones para agregar el token de autentificacion cada que haga
// una peticion al backend
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);


// Intercepcion de respuestas, si se expira el token, lo renovamos 
api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        // Evitamos interceptar si la petición original era el login (para no intentar refrescar en un login fallido)
        const isLoginRequest = originalRequest.url?.includes('/token/');

        if (error.response?.status === 401 && !originalRequest._retry && !isLoginRequest) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (!refreshToken) throw new Error('No hay refresh token');

                // solicitamos un nuevo token 
                const response = await axios.post(`${API_URL}/token/refresh/`, {
                    refresh : refreshToken
                });

                const newAccessToken = response.data.access;
                localStorage.setItem('access_token', newAccessToken);

                // Actualizamos el header y reintentamos la petición original que había fallado
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return api(originalRequest);
            }

            catch (refreshError) {
                // Si el refresh token también expiró, el usuario debe hacer login de nuevo
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                
                // Solo redirigimos si no estamos ya en la página de login
                // Esto evita el problema de que el mensaje de error parpadee y la página se recargue
                if (window.location.pathname !== '/login') {
                    window.location.href = '/login'; // Forzamos redirección al login
                }
                
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
)