import { api } from "../../api/axios";

export interface CrearNuevaMembresiaPagoDTO{
    cliente_id : number;
    tipo_membresia_id : number;
    descuento : boolean;
    porcentaje_descuento: number;
    metodo_pago_id : number;
}

export interface RegistrarRenovacionPagoDTO { // para pagar membresia ya existente 
    membresia: number;
    metodo_pago :  number;
}

export interface ActualizarMembresiaPagoDTO {
    tipo_membresia_id : number;
    metodo_pago_id : number
}

export interface TipoMembresiaDTO {
    id: number;
    nombre: string ;
    descripcion : string ;
    monto : string;
}

export interface MetodoPagoDTO {
    id : number;
    nombre : string;
}

export interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}
export const paysService = {
    crearMembresiaConPago: async (payload: CrearNuevaMembresiaPagoDTO): Promise<any> => {
        // Apunta al ViewSet o endpoint coordinado que creamos en Django
        const response = await api.post('/pays/membresias/', payload);
        return response.data;
    },
    /**
     * Registra un pago de renovación para una membresía que ya existe.
     * Modifica de forma automática la fecha de vencimiento un mes más en el Backend.
     */
    registrarRenovacion: async (payload: RegistrarRenovacionPagoDTO): Promise<any> => {
        // Apunta al ViewSet que maneja tu PagoMembresiaWriteSerializer
        const response = await api.post('/pays/pagos-de-membresias/', payload);
        return response.data;
    },

    actualizarMembresiaConPago: async (id: number | string, payload: ActualizarMembresiaPagoDTO): Promise<any> => {
        // Apunta al ViewSet de 
        const response = await api.post(`/pays/membresias/${id}/cambiar-plan/`, payload);
        return response.data;
    },

    obtenerTiposMembresia : async (): Promise<TipoMembresiaDTO[]> => {
        const response = await api.get<TipoMembresiaDTO[]>('/pays/tipos-de-membresias/');
        return response.data;
    },

    obtenerMetodosPago: async (): Promise<MetodoPagoDTO[]> => {
        const response = await api.get<MetodoPagoDTO[]>('/pays/metodos-de-pago/'); // Ajusta el endpoint si tu router varía
        return response.data;
    },

    /**
     * Busca la membresía activa de un cliente usando su código de socio (ej: "S-10023").
     * Retorna un array. Si está vacío, el cliente no tiene membresía registrada.
     */
    buscarMembresiaPorCodigoSocio: async (codigoSocio: string): Promise<any[]> => {
        const response = await api.get<any[]>(`/pays/membresias/`, {
            params: {
                // Pasamos el query parameter exacto que configuramos en Django
                'cliente__codigo_cliente': codigoSocio
            }
            });
        return response.data;
    },
    /**
     * Obtiene el historial de pagos paginado y con soporte de búsqueda global por texto.
     * @param page El número de página actual (por defecto 1)
     * @param query El término de búsqueda escrito por la recepcionista (opcional)
     */
    obtenerHistorialPagos: async (page: number = 1, query: string = ''): Promise<PaginatedResponse<any>> => {
        const response = await api.get<PaginatedResponse<any>>('/pays/pagos-de-membresias/', {
        params: {
            page: page,
            search: query || undefined // Si el query está vacío, no manda el parámetro
        }
        });
        return response.data;
    },

    enviarComprobante: async (id: number | string): Promise<any> => {
        const response = await api.post(`/pays/membresias/${id}/enviar-comprobante/`);
        return response.data;
    }
}