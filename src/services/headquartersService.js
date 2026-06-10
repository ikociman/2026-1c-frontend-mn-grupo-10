import axios from "axios";
import { sedes as sedesMock } from "../constants/reservaData";

const API_BASE_URL = "http://localhost:3000";

export async function getHeadquarters() {
    try {
        const response = await axios.get(`${API_BASE_URL}/headquarters`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener sedes, usando mock:", error);
        return sedesMock;
    }
}