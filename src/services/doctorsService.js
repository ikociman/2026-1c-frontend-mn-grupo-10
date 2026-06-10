import axios from "axios";
import { mockDoctors } from "../mocks/reservaData.js";

const API_BASE_URL = "http://38.242.222.157:3219";

export async function getDoctors() {
    try {
        const response = await axios.get(`${API_BASE_URL}/doctors`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener doctores, usando mock:", error);
        return mockDoctors;
    }
}
