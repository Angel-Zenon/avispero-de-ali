import { api } from "../../api/axios";

// archivo de servicion para control de staff administrativo

export interface RegistrarEmpleadoDTO {
    email: string;
    password?: string; 
    first_name: string;
   // last_name: string;
    cargo_id: number; 
    curp: string;
    fecha_nacimiento: string;
    telefono: string;
}

export const registrarEmpleado = async (empleado: RegistrarEmpleadoDTO): Promise<any> => {
    const response = await api.post('/users/gestion-usuarios/', empleado);
    return response.data;
};