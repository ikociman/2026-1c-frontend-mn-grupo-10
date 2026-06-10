import axios from "axios";
import { procedimientos as procedimientosMock } from "../constants/reservaData";

const API_BASE_URL = "http://localhost:3000";

export async function getProcedures() {
    try {
        const response = await axios.get(`${API_BASE_URL}/procedures`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener procedimientos, usando mock:", error);
        return procedimientosMock;
    }
}