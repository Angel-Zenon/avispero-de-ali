// Lo que React le envía a Django cuando se logean los usuarios
export interface LoginCredentials {
    email: string; 
    password: string;
}

// Lo que Django (SimpleJWT) le responde a React
export interface LoginResponse {
    access: string;
    refresh: string;
}