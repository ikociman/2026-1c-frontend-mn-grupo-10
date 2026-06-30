import apiClient from "./apiClient";

export async function getDoctors() {
    const response = await apiClient.get("/doctors");
    return response.data;
}
