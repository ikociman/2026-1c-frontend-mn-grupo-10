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

const SCHEDULER_STATUS_TO_CONSULTATION_STATE = {
  "En espera": "RESERVED",
  "En consulta": "CONFIRMED",
  Realizado: "DONE",
  Cancelado: "CANCELED",
};

export function formatAppointmentDate(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function formatAppointmentTime(dateHour) {
  if (!dateHour) return "";
  return new Date(dateHour).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function getDateBadgeParts(dateStr) {
  const [, month, day] = dateStr.split("-");
  return {
    month: MONTHS_SHORT[Number(month) - 1] ?? month,
    day: String(Number(day)).padStart(2, "0"),
  };
}

export function getNextAppointment(appointments) {
  return (
    [...appointments]
      .filter(
        (appointment) =>
          appointment.status !== "Cancelado" && appointment.status !== "Realizado",
      )
      .sort((left, right) =>
        `${left.date}T${left.time}`.localeCompare(`${right.date}T${right.time}`),
      )[0] ?? null
  );
}

export function getAppointmentById(appointments, id) {
  return appointments.find((appointment) => appointment.id === id) ?? null;
}

function formatPatientName(patientName) {
  if (!patientName.includes(",")) return patientName;

  const [lastName, firstName] = patientName.split(",").map((part) => part.trim());
  return `${firstName} ${lastName}`;
}

function getInitials(fullName) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function buildConsultationMockFromAppointment(appointment) {
  if (!appointment) return null;

  const patientName = formatPatientName(appointment.patient);
  const dni = appointment.dni.replace(/^DNI\s+/i, "");

  return {
    patient: {
      initials: getInitials(patientName),
      name: patientName,
      age: appointment.age ?? 42,
      gender: appointment.gender ?? "No especificado",
      dni,
      insurance: appointment.insurance,
      affiliateNumber: appointment.affiliateNumber ?? "042398124-01",
    },
    appointment: {
      date: formatAppointmentDate(appointment.date),
      time: `${appointment.time} hs`,
      state:
        SCHEDULER_STATUS_TO_CONSULTATION_STATE[appointment.status] ?? "RESERVED",
      reason:
        appointment.reason ??
        `Consulta en ${appointment.sede}.`,
    },
    clinical_obs:
      appointment.clinicalObs ??
      "Sin observaciones clínicas registradas para este turno.",
    studies: appointment.studies ?? [],
  };
}
