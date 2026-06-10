import axios from "axios";
import { mockDoctors } from "../constants/reservaData";

const API_BASE_URL = "http://localhost:3000";

export async function getDoctors() {
    try {
        const response = await axios.get(`${API_BASE_URL}/doctors`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener doctores, usando mock:", error);
        return mockDoctors;
    }
}
