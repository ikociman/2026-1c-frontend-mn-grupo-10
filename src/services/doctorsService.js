import axios from "axios";
import { mockDoctors } from "../mocks/reservaData.js";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getDoctors() {
    const response = await axios.get(`${API_BASE_URL}/doctors`);
    return response.data;
}

export function getDoctorsMock() {
    return mockDoctors;
}
