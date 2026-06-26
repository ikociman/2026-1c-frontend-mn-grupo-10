import apiClient from "./apiClient";
import { mockTimeSlots } from "../mocks/reservaData.js";

export async function getSlots({ procedureCode, date, headquarterId }) {
    const params = { procedureCode, date };
    if (headquarterId && headquarterId !== "any") {
        params.headquarterId = headquarterId;
    }
    const response = await apiClient.get("/slots", {
        params,
    });
    return response.data;
}

export function getSlotsMock() {
    return mockTimeSlots;
}
