export const WEEK_DAYS = [
  { value: "MONDAY", label: "Lunes" },
  { value: "TUESDAY", label: "Martes" },
  { value: "WEDNESDAY", label: "Miercoles" },
  { value: "THURSDAY", label: "Jueves" },
  { value: "FRIDAY", label: "Viernes" },
  { value: "SATURDAY", label: "Sabado" },
  { value: "SUNDAY", label: "Domingo" },
];

export const MOCK_HEADQUARTERS = [
  {
    id: "hq-palermo",
    name: "Sede Palermo",
    address: "Av. Santa Fe 3250",
  },
  {
    id: "hq-belgrano",
    name: "Sede Belgrano",
    address: "Av. Cabildo 1800",
  },
  {
    id: "hq-recoleta",
    name: "Sede Recoleta",
    address: "Junin 1263",
  },
  {
    id: "hq-microcentro",
    name: "Sede Microcentro",
    address: "Tucuman 745",
  },
];

export const MOCK_DOCTOR = {
  id: "6a03a16fee5ed7cd547423a8",
  name: "Dra. Valentina Ruiz",
  userId: "user-1",
  registration: "MN 123456",
  proceduresCodes: ["CARDIO-01", "CARDIO-02"],
  headquartersIds: ["hq-palermo", "hq-belgrano", "hq-recoleta", "hq-microcentro"],
  availabilities: [
    {
      weekDay: "MONDAY",
      startTime: "09:00:00.000Z",
      endTime: "13:00:00.000Z",
      headquarterId: "hq-palermo",
    },
    {
      weekDay: "WEDNESDAY",
      startTime: "14:00:00.000Z",
      endTime: "18:00:00.000Z",
      headquarterId: "hq-belgrano",
    },
    {
      weekDay: "FRIDAY",
      startTime: "10:30:00.000Z",
      endTime: "15:30:00.000Z",
      headquarterId: "hq-recoleta",
    },
  ],
};
