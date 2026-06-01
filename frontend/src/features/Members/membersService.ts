import { api } from "../../api/axios";

export interface Cliente {
    id: number;
    codigo_cliente : string;
    nombres : string;
    apellido_paterno : string;
    apellido_materno : string;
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

// interfaz para registrar el cliente
export interface RegistrarClienteDTO {
  curp: string;
  nombres: string;
  apellido_paterno: string;
  apellido_materno: string;
  fecha_nacimiento: string;
  telefono: string;
  correo_electronico: string;
  telefono_emergencia: string;
  enfermedades: string;
}


export const registrarCliente = async (cliente: RegistrarClienteDTO): Promise<any> => {
  const response = await api.post('/users/clientes/', cliente);
  return response.data;
};

// Interfaz para actualizar el cliente
export interface ActualizarClienteDTO {
  telefono: string;
  correo_electronico: string;
  telefono_emergencia: string;
  enfermedades: string;
  estatus?: boolean;
}

// Obtener un cliente por su código único de 6 dígitos
export const getClienteByCodigo = async (codigo: string): Promise<Cliente> => {
  const response = await api.get<Cliente>(`/users/clientes/${codigo}/`);
  return response.data;
};

// Actualizar un cliente usando PATCH por su código único de 6 dígitos
export const actualizarCliente = async (codigo: string, cliente: ActualizarClienteDTO): Promise<Cliente> => {
  const response = await api.patch<Cliente>(`/users/clientes/${codigo}/`, cliente);
  return response.data;
};

export interface MembresiaStats {
  socios_activos: number;
  renovaciones_mes: number;
  nuevos_socios: number;
}

export const getMembresiaStats = async (): Promise<MembresiaStats> => {
  const response = await api.get<MembresiaStats>('/pays/membresias/stats/');
  return response.data;
};