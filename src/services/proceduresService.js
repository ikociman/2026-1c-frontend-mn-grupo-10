import axios from "axios";
import { procedimientos as procedimientosMock } from "../mocks/reservaData.js";

const API_BASE_URL = "http://38.242.222.157:3219";

export async function getProcedures() {
    try {
        const response = await axios.get(`${API_BASE_URL}/procedures`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener procedimientos, usando mock:", error);
        return procedimientosMock;
    }
}