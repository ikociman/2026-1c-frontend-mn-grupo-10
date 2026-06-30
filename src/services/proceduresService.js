import apiClient from "./apiClient";

export async function getProcedures() {
    const response = await apiClient.get("/procedures");
    return response.data;
}
