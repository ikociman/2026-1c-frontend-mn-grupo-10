import axios from "axios";
import { mockTimeSlots } from "../constants/reservaData";

const API_BASE_URL = "http://localhost:3000";

export async function getSlots({ procedureCode, date, headquarterId }) {
    try {
        const response = await axios.get(`${API_BASE_URL}/schedules/slots`, {
            params: { procedureCode, date, headquarterId },
            headers: { "x-user-id": "patient-user-1" },
        });
        return response.data;
    } catch (error) {
        console.warn("Error al obtener slots, usando mock:", error);
        return mockTimeSlots;
    }
}