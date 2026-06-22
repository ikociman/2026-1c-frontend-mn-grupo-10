import { apiClient } from "./apiClient.js";

//Crear availability.
export const createAvailability = async (doctorId, availabilityData) => {
    const response = await apiClient.post(
        `/doctors/${doctorId}/availabilities`,
        availabilityData
    );
    return response.data;
};

//Modificar availability
export const updateAvailability = async (doctorId, originalWeekDay, originalStartTime, changes) => {
    const response = await apiClient.patch(
        `/doctors/${doctorId}/availabilities/${originalWeekDay}/${originalStartTime}`,
        changes
    );
    return response.data;
};

//Eliminar availability
export const deleteAvailability = async (doctorId, weekDay, startTime) => {
    const response = await apiClient.delete(
        `/doctors/${doctorId}/availabilities/${weekDay}/${startTime}`
    );
    return response.data;
};

//Traer availability
export const getDoctor = async (doctorId) => {
    // Le pegamos a la ruta exacta que me pasaste
    const response = await apiClient.get(`/doctors/${doctorId}`);
    return response.data;
};

//Traer headquarters.
export const getHeadquarters = async () => {
    const response = await apiClient.get('/headquarters');
    return response.data;
};