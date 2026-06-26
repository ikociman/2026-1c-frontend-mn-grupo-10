import apiClient from "./apiClient";
import { mockTimeSlots } from "../mocks/reservaData.js";

export async function getSlots({ procedureCode, date, headquarterId }) {
    const params = { procedureCode, date };
    if (headquarterId && headquarterId !== "any") {
        params.headquarterId = headquarterId;
    }
    const response = await apiClient.get("/schedules/slots", {
        params,
        headers: { "x-user-id": "patient-user-1" },
    });
    return response.data;
}

export function getSlotsMock() {
    return mockTimeSlots;
}
