import axios from "axios";
import { sedes as sedesMock } from "../mocks/reservaData.js";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getHeadquarters() {
    try {
        const response = await axios.get(`${API_BASE_URL}/headquarters`);
        return response.data;
    } catch (error) {
        console.warn("Error al obtener sedes, usando mock:", error);
        return sedesMock;
    }
}