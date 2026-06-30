import apiClient from "./apiClient";

export async function getNotifications() {
    const response = await apiClient.get("/notifications");
    return response.data;
}

export async function patchNotifications(notifications) {
    const response = await apiClient.patch("/notifications", {
        ids: notifications,
        state: "READ"
    });

    return response.data;
}

