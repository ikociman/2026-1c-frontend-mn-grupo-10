import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getAppointments(filters = {}) {
    const response = await axios.get(`${API_BASE_URL}/appointments`, { params: filters });
    return response.data;
}
