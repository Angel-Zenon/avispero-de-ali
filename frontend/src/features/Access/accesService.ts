import { api } from "../../api/axios";


export interface RegistrarAsistenciaDTO {
    cliente : number; // id_cliente que se mapea atraves de su codigo ingresado en la interfaz 
}

export const accessService = {
    /**
     * Registra una nueva asistencia en el servidor.
     * Si la membresía está vencida, Django responderá con un error 400.
     */
    registrarAsistencia: async (payload: RegistrarAsistenciaDTO): Promise<any> => {
        const response = await api.post('/asistencias/', payload);
        return response.data;
    }
};