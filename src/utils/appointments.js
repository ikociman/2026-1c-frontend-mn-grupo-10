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

export function formatAppointmentDate(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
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
