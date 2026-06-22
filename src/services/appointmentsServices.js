import { apiClient } from "./apiClient.js";

// GET: Traer todos los turnos
export const getAppointments = async () => {
    const response = await apiClient.get('/appointments');
    return response.data;
};

// PATCH: Reagendar / modificar un turno
export const updateAppointment = async (appointmentId, changes) => {
    const response = await apiClient.patch(`/appointments/${appointmentId}`, changes);
    return response.data;
};