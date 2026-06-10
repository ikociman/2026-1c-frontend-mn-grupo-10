import axios from "axios";
import { procedimientos as procedimientosMock } from "../mocks/reservaData.js";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getProcedures() {
    const response = await axios.get(`${API_BASE_URL}/procedures`);
    return response.data;
}

export function getProceduresMock() {
    return procedimientosMock;
}
