import apiClient from "./apiClient";

export async function getAppointments(params = {}) {
  const response = await apiClient.get("/appointments", { params });
  return response.data;
}

export async function createAppointments(appointments) {
  const response = await apiClient.post("/appointments", appointments);
  return response.data;
}

export async function confirmAppointmentChange(appointmentId, reason) {
  const response = await apiClient.patch(`/appointments/${appointmentId}`, {
    state: "CONFIRMED",
    reason,
  });

  return response.data;
}

export async function cancelAppointment(appointmentId, reason) {
  await apiClient.delete(`/appointments/${appointmentId}`, {
    data: { reason },
  });
}
