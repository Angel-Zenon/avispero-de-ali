import { api } from "../../api/axios";

// archivo de servicion para control de staff administrativo

export interface RegistrarEmpleadoDTO {
    email: string;
    first_name: string;
    last_name: string;
    cargo_id: number; 
    curp: string;
    fecha_nacimiento: string;
    telefono: string;
}

export interface Empleado {
    usuario: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
        curp: string;
        telefono: string;
        is_staff: boolean;
        is_active: boolean;
        fotografia: string | null;
    };
    cargo: {
        id: number;
        nombre: string;
        descripcion: string;
        salario: string;
    };
}

export interface ActualizarEmpleadoDTO {
    email: string;
    telefono: string;
    first_name?: string;
    last_name?: string;
    cargo_id?: number;
    is_active?: boolean;
}

export const registrarEmpleado = async (empleado: RegistrarEmpleadoDTO): Promise<any> => {
    const response = await api.post('/users/gestion-usuarios/', empleado);
    return response.data;
};

export const getEmpleados = async (): Promise<Empleado[]> => {
    const response = await api.get<Empleado[]>('/users/empleados/');
    return response.data;
};

export const getEmpleadoById = async (id: number | string): Promise<Empleado> => {
    const response = await api.get<Empleado>(`/users/empleados/${id}/`);
    return response.data;
};

export const actualizarEmpleado = async (id: number | string, empleado: ActualizarEmpleadoDTO): Promise<any> => {
    const response = await api.patch(`/users/gestion-usuarios/${id}/`, empleado);
    return response.data;
};