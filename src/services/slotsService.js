import apiClient from "./apiClient";

export async function getSlots({ procedureCode, date, headquarterId, doctorId } = {}) {
    const params = {};
    if (procedureCode) {
        params.procedureCode = procedureCode;
    }
    if (date) {
        params.date = date;
    }
    if (doctorId) {
        params.doctorId = doctorId;
    }
    if (headquarterId && headquarterId !== "any") {
        params.headquarterId = headquarterId;
    }
    const response = await apiClient.get("/schedules/slots", {
        params,
    });
    return response.data;
}
