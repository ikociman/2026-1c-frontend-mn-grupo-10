import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getNotifications(userId, state) {
    const params = state ? { state } : {};
    const response = await axios.get(`${API_BASE_URL}/notifications`, {
        headers: { "x-user-id": userId },
        params,
    });
    return response.data;
}
