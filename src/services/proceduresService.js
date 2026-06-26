import apiClient from "./apiClient";
import { procedimientos as procedimientosMock } from "../mocks/reservaData.js";

export async function getProcedures() {
    const response = await apiClient.get("/procedures");
    return response.data;
}

export function getProceduresMock() {
    return procedimientosMock;
}
