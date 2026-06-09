const MONTHS_SHORT = [
  "ENE",
  "FEB",
  "MAR",
  "ABR",
  "MAY",
  "JUN",
  "JUL",
  "AGO",
  "SEP",
  "OCT",
  "NOV",
  "DIC",
];

const PATIENT_STATUS_LABELS = {
  CONFIRMED: "Confirmada",
  RESERVED: "Pendiente",
  DONE: "Finalizada",
  CANCELED: "Cancelada",
};

export function getPatientAppointmentType(appointment) {
  return appointment.headquarter.name.toLowerCase().includes("virtual")
    ? "Virtual"
    : "Presencial";
}

export function getPatientAppointmentStatusLabel(state) {
  return PATIENT_STATUS_LABELS[state] ?? state;
}

export function getPatientDateBadgeParts(dateHour) {
  const date = new Date(dateHour);
  return {
    month: MONTHS_SHORT[date.getMonth()],
    day: String(date.getDate()).padStart(2, "0"),
  };
}

export function formatPatientAppointmentDate(dateHour) {
  const date = new Date(dateHour);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

export function formatPatientAppointmentTime(dateHour) {
  return new Date(dateHour).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function getNextPatientAppointment(appointments) {
  const now = new Date();

  return (
    [...appointments]
      .filter(
        (appointment) =>
          appointment.state !== "DONE" && appointment.state !== "CANCELED",
      )
      .filter((appointment) => new Date(appointment.dateHour) >= now)
      .sort(
        (left, right) =>
          new Date(left.dateHour).getTime() - new Date(right.dateHour).getTime(),
      )[0] ?? null
  );
}

export function getPatientAppointmentLocation(appointment) {
  return `${appointment.headquarter.name} - ${appointment.headquarter.address}`;
}

export function mapPatientStateToListStatus(state) {
  switch (state) {
    case "CONFIRMED":
      return "upcoming";
    case "RESERVED":
      return "awaiting";
    case "DONE":
      return "completed";
    case "CANCELED":
      return "cancelled";
    default:
      return "upcoming";
  }
}

export function getPatientAppointmentDisplayParts(dateHour) {
  const date = new Date(dateHour);
  const { month, day } = getPatientDateBadgeParts(dateHour);

  return {
    day,
    month,
    year: String(date.getFullYear()),
    time: formatPatientAppointmentTime(dateHour),
  };
}
