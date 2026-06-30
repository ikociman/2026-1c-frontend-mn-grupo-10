import apiClient from "./apiClient.js";

const buildAppointmentParams = ({ search, headquarterId, state, date, startDate, endDate, sortDirection, page, pageSize } = {}) => {
    const params = {};

    if (search?.trim()) params.search = search.trim();
    if (headquarterId) params.headquarterId = headquarterId;
    if (state) params.state = state;
    if (sortDirection) params.sortDirection = sortDirection;
    if (page) params.page = page;
    if (pageSize) params.pageSize = pageSize;
    if (date) {
        params.startDate = `${date}T00:00:00.000Z`;
        params.endDate = `${date}T23:59:59.999Z`;
    } else {
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
    }

    return params;
};

// GET: Traer turnos con filtros aplicados en backend
export const getAppointments = async (filters = {}) => {
    const response = await apiClient.get('/appointments', {
        params: buildAppointmentParams(filters)
    });
    return response.data;
};

// PATCH: Reagendar / modificar un turno
export const updateAppointment = async (appointmentId, changes) => {
    const response = await apiClient.patch(`/appointments/${appointmentId}`, changes);
    return response.data;
};
