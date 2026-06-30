import apiClient from "./apiClient";

export async function getNotifications(state) {
    const params = state ? { state } : {};
    const response = await apiClient.get("/notifications", { params });
    return response.data;
}

export async function markNotificationsAsRead(ids) {
    const response = await apiClient.patch("/notifications", { ids, state: "READ" });
    return response.data;
}

