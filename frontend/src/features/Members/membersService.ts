import { api } from "../../api/axios";

export interface Cliente {
    id: number;
    codigo_cliente : string;
    nombres : string;
    apellido_paterno : string;
    curp : string;
    fecha_nacimiento : string;
    telefono : string;
    correo_electronico : string;
    telefono_emergencia : string;
    alergias : string | null;
    enfermedades : string | null;
    estatus : boolean;
}

//  Función del servicio
export const getClientes = async (): Promise<Cliente[]> => {
  // Axios inyectará automáticamente el JWT gracias al interceptor que configuramos
    const response = await api.get<Cliente[]>('/users/clientes/');
    return response.data;
};