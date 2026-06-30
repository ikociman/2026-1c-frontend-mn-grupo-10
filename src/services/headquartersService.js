import apiClient from "./apiClient";

export async function getHeadquarters() {
    const response = await apiClient.get("/headquarters");
    return response.data;
}
