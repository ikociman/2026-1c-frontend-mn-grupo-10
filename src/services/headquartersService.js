import apiClient from "./apiClient";
import { sedes as sedesMock } from "../mocks/reservaData.js";

export async function getHeadquarters() {
    const response = await apiClient.get("/headquarters");
    return response.data;
}

export function getHeadquartersMock() {
    return sedesMock;
}
