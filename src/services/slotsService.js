import axios from "axios";
import { mockTimeSlots } from "../constants/reservaData";

const API_BASE_URL = "http://localhost:3000";

export async function getSlots({ procedureCode, date, headquarterId }) {
    try {
        const params = { procedureCode, date };
        if (headquarterId && headquarterId !== "any") {
            params.headquarterId = headquarterId;
        }
        const response = await axios.get(`${API_BASE_URL}/schedules/slots`, {
            params,
            headers: { "x-user-id": "patient-user-1" },
        });
        return response.data;
    } catch (error) {
        console.warn("Error al obtener slots, usando mock:", error);
        return mockTimeSlots;
    }
}