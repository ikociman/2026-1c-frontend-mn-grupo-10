import apiClient from "./apiClient";
import { mockDoctors } from "../mocks/reservaData.js";

export async function getDoctors() {
    const response = await apiClient.get("/doctors");
    return response.data;
}

export function getDoctorsMock() {
    return mockDoctors;
}
