import axios from "axios";
import { sedes as sedesMock } from "../mocks/reservaData.js";

const API_BASE_URL = import.meta.env.VITE_BASEURL_BACKEND;

export async function getHeadquarters() {
    const response = await axios.get(`${API_BASE_URL}/headquarters`);
    return response.data;
}

export function getHeadquartersMock() {
    return sedesMock;
}
