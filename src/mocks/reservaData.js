export const sedes = [
    { id: "6a04f42341d77b1c07faced3", name: "Sanatorio 123", address: "Calle 123" },
    { id: "6a04f42341d77b1c07faced4", name: "Sanatorio 456", address: "Calle 456" },
    { id: "6a28b7d2f3aeaf37c428a3c4", name: "Centro Médico Norte", address: "Av. Norte 123" },
    { id: "6a28b7d2f3aeaf37c428a3c5", name: "Centro Médico Sur", address: "Av. Sur 456" },
    { id: "6a28b7d2f3aeaf37c428a3c6", name: "Centro Médico Este", address: "Av. Este 789" },
    { id: "6a28b7d2f3aeaf37c428a3c7", name: "Centro Médico Oeste", address: "Av. Oeste 321" },
    { id: "6a28b7d2f3aeaf37c428a3c8", name: "Clínica Central", address: "Calle Central 555" }
];

export const procedimientos = [
    { id: "6a04f42341d77b1c07faced9", code: "CARD001", name: "Consulta Cardiologia", durationMinutes: 30, cost: 500 },
    { id: "6a04f42341d77b1c07faceda", code: "DERM001", name: "Consulta Dermatologia", durationMinutes: 30, cost: 400 },
    { id: "6a04f42341d77b1c07facedb", code: "ORTHO001", name: "Consulta Ortopedia", durationMinutes: 45, cost: 600 },
    { id: "6a04f42341d77b1c07facedc", code: "NEURO001", name: "Consulta Neurologia", durationMinutes: 30, cost: 550 },
    { id: "6a28b7d2f3aeaf37c428a3c9", code: "CONS001", name: "Consulta General", durationMinutes: 30, cost: 500 },
    { id: "6a28b7d2f3aeaf37c428a3ca", code: "CONS002", name: "Consulta Cardiología", durationMinutes: 45, cost: 800 },
    { id: "6a28b7d2f3aeaf37c428a3cb", code: "CONS003", name: "Consulta Dermatología", durationMinutes: 30, cost: 700 },
    { id: "6a28b7d2f3aeaf37c428a3cc", code: "CONS004", name: "Consulta Ortopedia", durationMinutes: 45, cost: 900 },
    { id: "6a28b7d2f3aeaf37c428a3cd", code: "CONS005", name: "Consulta Neurología", durationMinutes: 60, cost: 1000 },
    { id: "6a28b7d2f3aeaf37c428a3ce", code: "CONS006", name: "Consulta Pediatría", durationMinutes: 30, cost: 600 },
    { id: "6a28b7d2f3aeaf37c428a3cf", code: "CONS007", name: "Consulta Ginecología", durationMinutes: 45, cost: 850 },
    { id: "6a28b7d2f3aeaf37c428a3d0", code: "CONS008", name: "Consulta Oftalmología", durationMinutes: 30, cost: 750 },
    { id: "6a28b7d2f3aeaf37c428a3d1", code: "PROC001", name: "Electrocardiograma", durationMinutes: 20, cost: 400 },
    { id: "6a28b7d2f3aeaf37c428a3d2", code: "PROC002", name: "Radiografía", durationMinutes: 15, cost: 350 },
    { id: "6a28b7d2f3aeaf37c428a3d3", code: "PROC003", name: "Ecografía", durationMinutes: 30, cost: 600 },
    { id: "6a28b7d2f3aeaf37c428a3d4", code: "PROC004", name: "Análisis de Sangre", durationMinutes: 10, cost: 250 },
    { id: "6a28b7d2f3aeaf37c428a3d5", code: "CIRU001", name: "Cirugía Menor", durationMinutes: 120, cost: 5000 },
    { id: "6a28b7d2f3aeaf37c428a3d6", code: "CIRU002", name: "Cirugía Mayor", durationMinutes: 240, cost: 15000 },
    { id: "6a28b7d2f3aeaf37c428a3d7", code: "LAB001", name: "Laboratorio Completo", durationMinutes: 45, cost: 1200 }
];

export const mockTimeSlots = [
  {
    id: "slot1",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T09:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot2",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T09:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot3",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T10:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot4",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T10:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot5",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T14:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot6",
    doctor: { id: "doc1", userId: "user456", name: "Dr. García", registration: "MN12345" },
    dateHour: "2026-06-15T14:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot7",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T08:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot8",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T08:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot9",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T11:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot10",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T11:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot11",
    doctor: { id: "doc3", userId: "user101", name: "Dr. Martínez", registration: "MN11111" },
    dateHour: "2026-06-15T15:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot12",
    doctor: { id: "doc3", userId: "user101", name: "Dr. Martínez", registration: "MN11111" },
    dateHour: "2026-06-15T15:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot13",
    doctor: { id: "doc3", userId: "user101", name: "Dr. Martínez", registration: "MN11111" },
    dateHour: "2026-06-15T16:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot14",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T10:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq2", name: "Sede Palermo", address: "Av. Independencia 5678" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot15",
    doctor: { id: "doc2", userId: "user789", name: "Dra. López", registration: "MN67890" },
    dateHour: "2026-06-15T10:30:00.000Z",
    duration: 30,
    headquarter: { id: "hq2", name: "Sede Palermo", address: "Av. Independencia 5678" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", description: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    cost: 500
  },
  {
    id: "slot16",
    doctor: { id: "doc3", userId: "user321", name: "Dra. Martínez", registration: "MN54321" },
    dateHour: "2026-06-16T09:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e9", code: "PEDI001", description: "Consulta Pediatría", durationMinutes: 30, cost: 480 },
    cost: 480
  },
  {
    id: "slot17",
    doctor: { id: "doc3", userId: "user321", name: "Dra. Martínez", registration: "MN54321" },
    dateHour: "2026-06-16T10:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0e9", code: "PEDI001", description: "Consulta Pediatría", durationMinutes: 30, cost: 480 },
    cost: 480
  },
  {
    id: "slot18",
    doctor: { id: "doc4", userId: "user654", name: "Dr. Fernández", registration: "MN98765" },
    dateHour: "2026-06-16T11:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0ea", code: "NEUR001", description: "Consulta Neurología", durationMinutes: 30, cost: 520 },
    cost: 520
  },
  {
    id: "slot19",
    doctor: { id: "doc4", userId: "user654", name: "Dr. Fernández", registration: "MN98765" },
    dateHour: "2026-06-16T12:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0ea", code: "NEUR001", description: "Consulta Neurología", durationMinutes: 30, cost: 520 },
    cost: 520
  },
  {
    id: "slot20",
    doctor: { id: "doc5", userId: "user987", name: "Dr. Ruiz", registration: "MN11223" },
    dateHour: "2026-06-16T14:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0eb", code: "CIRG001", description: "Consulta Cirugía General", durationMinutes: 30, cost: 550 },
    cost: 550
  },
  {
    id: "slot21",
    doctor: { id: "doc5", userId: "user987", name: "Dr. Ruiz", registration: "MN11223" },
    dateHour: "2026-06-16T15:00:00.000Z",
    duration: 30,
    headquarter: { id: "hq1", name: "Sede Centro", address: "Av. Libertador 1234" },
    procedure: { id: "64a1b2c3d4e5f6a7b8c9d0eb", code: "CIRG001", description: "Consulta Cirugía General", durationMinutes: 30, cost: 550 },
    cost: 550
  },
];


export const mockDoctors = [
  {
    id: "6a04f42341d77b1c07facece",
    name: "Dr. Juan Perez",
    userId: "doctor-user-1",
    registration: "MP-123456",
    proceduresCodes: [
      "CARD001"
    ],
    headquartersIds: [
      "6a04f42341d77b1c07faced3",
      "6a04f42341d77b1c07faced4"
    ],
    availabilities: [
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "17:00",
        headquarterId: "6a04f42341d77b1c07faced3"
      },
      {
        weekDay: "MONDAY",
        startTime: "22:00",
        endTime: "23:00",
        headquarterId: "6a04f42341d77b1c07faced3"
      }
    ]
  },
  {
    id: "6a04f42341d77b1c07facecf",
    name: "Dra. Maria Gomez",
    userId: "doctor-user-2",
    registration: "MP-654321",
    proceduresCodes: [
      "CARD001"
    ],
    headquartersIds: [
      "6a04f42341d77b1c07faced3"
    ],
    availabilities: [
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "17:00",
        headquarterId: "6a04f42341d77b1c07faced3"
      },
      {
        weekDay: "MONDAY",
        startTime: "22:00",
        endTime: "23:00",
        headquarterId: "6a04f42341d77b1c07faced3"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3d8",
    name: "Dr. García López",
    userId: "6a28b7d2f3aeaf37c428a37e",
    registration: "REG1000",
    proceduresCodes: [
      "CONS001",
      "CIRU002",
      "PROC004",
      "CIRU001",
      "PROC003",
      "CONS004"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c5"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "TUESDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3e0",
    name: "Dra. Martínez Rodríguez",
    userId: "6a28b7d2f3aeaf37c428a37f",
    registration: "REG1001",
    proceduresCodes: [
      "CONS001",
      "CONS007",
      "CONS008",
      "PROC004",
      "LAB001",
      "CONS002",
      "CONS006"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c8",
      "6a28b7d2f3aeaf37c428a3c4"
    ],
    availabilities: [
      {
        weekDay: "THURSDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "TUESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3e8",
    name: "Dr. Fernández González",
    userId: "6a28b7d2f3aeaf37c428a380",
    registration: "REG1002",
    proceduresCodes: [
      "CIRU001",
      "CONS006",
      "CONS001",
      "PROC004"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c8",
      "6a28b7d2f3aeaf37c428a3c5"
    ],
    availabilities: [
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "THURSDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "MONDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3ed",
    name: "Dra. López Martínez",
    userId: "6a28b7d2f3aeaf37c428a381",
    registration: "REG1003",
    proceduresCodes: [
      "CONS004",
      "CONS002",
      "CIRU001"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c4"
    ],
    availabilities: [
      {
        weekDay: "FRIDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3f5",
    name: "Dr. Rodríguez Fernández",
    userId: "6a28b7d2f3aeaf37c428a382",
    registration: "REG1004",
    proceduresCodes: [
      "PROC001",
      "PROC003",
      "CIRU001",
      "CONS008",
      "CONS003"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c5",
      "6a28b7d2f3aeaf37c428a3c6"
    ],
    availabilities: [
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "SATURDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "FRIDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "MONDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "FRIDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "FRIDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a3ff",
    name: "Dra. González López",
    userId: "6a28b7d2f3aeaf37c428a383",
    registration: "REG1005",
    proceduresCodes: [
      "LAB001",
      "CIRU002",
      "CONS004",
      "CONS003",
      "PROC002",
      "CONS005",
      "CONS001"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c6"
    ],
    availabilities: [
      {
        weekDay: "SATURDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "TUESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "FRIDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "MONDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "THURSDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "FRIDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "TUESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "THURSDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "MONDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a409",
    name: "Dr. Martínez Fernández",
    userId: "6a28b7d2f3aeaf37c428a384",
    registration: "REG1006",
    proceduresCodes: [
      "CONS004",
      "PROC002",
      "CONS003",
      "CIRU001"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a411",
    name: "Dra. López González",
    userId: "6a28b7d2f3aeaf37c428a385",
    registration: "REG1007",
    proceduresCodes: [
      "CONS002",
      "CONS004",
      "CONS006"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a41d",
    name: "Dr. Fernández Martínez",
    userId: "6a28b7d2f3aeaf37c428a386",
    registration: "REG1008",
    proceduresCodes: [
      "CONS002",
      "CONS005",
      "CIRU001",
      "PROC002",
      "CONS007",
      "PROC004"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c8"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "FRIDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "TUESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a429",
    name: "Dra. González Rodríguez",
    userId: "6a28b7d2f3aeaf37c428a387",
    registration: "REG1009",
    proceduresCodes: [
      "CONS003",
      "CONS008",
      "PROC002",
      "CONS007",
      "CONS001",
      "CONS002",
      "CIRU002"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c4",
      "6a28b7d2f3aeaf37c428a3c8"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "THURSDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "THURSDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a436",
    name: "Dr. Rodríguez López",
    userId: "6a28b7d2f3aeaf37c428a388",
    registration: "REG1010",
    proceduresCodes: [
      "CIRU002",
      "PROC004",
      "CONS002",
      "CONS004",
      "PROC002"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c6",
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c8"
    ],
    availabilities: [
      {
        weekDay: "THURSDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "FRIDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a43c",
    name: "Dra. Martínez López",
    userId: "6a28b7d2f3aeaf37c428a389",
    registration: "REG1011",
    proceduresCodes: [
      "CONS002",
      "PROC002",
      "CONS001",
      "LAB001",
      "CONS007"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c5",
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c6"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "THURSDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "MONDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "FRIDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "FRIDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "TUESDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a448",
    name: "Dr. López Fernández",
    userId: "6a28b7d2f3aeaf37c428a38a",
    registration: "REG1012",
    proceduresCodes: [
      "CIRU002",
      "PROC003",
      "CONS006",
      "PROC001",
      "CONS004",
      "CONS008"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c8",
      "6a28b7d2f3aeaf37c428a3c7"
    ],
    availabilities: [
      {
        weekDay: "TUESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a456",
    name: "Dra. Fernández López",
    userId: "6a28b7d2f3aeaf37c428a38b",
    registration: "REG1013",
    proceduresCodes: [
      "PROC004",
      "CONS003",
      "CIRU002",
      "CONS007"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c8"
    ],
    availabilities: [
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "TUESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a460",
    name: "Dr. González Martínez",
    userId: "6a28b7d2f3aeaf37c428a38c",
    registration: "REG1014",
    proceduresCodes: [
      "LAB001",
      "CONS008",
      "PROC002",
      "CONS002",
      "PROC003",
      "CONS007",
      "CIRU001"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7"
    ],
    availabilities: [
      {
        weekDay: "WEDNESDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a46e",
    name: "Dra. López Rodríguez",
    userId: "6a28b7d2f3aeaf37c428a38d",
    registration: "REG1015",
    proceduresCodes: [
      "CONS003",
      "CONS007",
      "CIRU001",
      "CONS006"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c4",
      "6a28b7d2f3aeaf37c428a3c5"
    ],
    availabilities: [
      {
        weekDay: "THURSDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "THURSDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "TUESDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a478",
    name: "Dr. Martínez González",
    userId: "6a28b7d2f3aeaf37c428a38e",
    registration: "REG1016",
    proceduresCodes: [
      "CIRU002",
      "PROC001",
      "CONS004",
      "CONS008"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c5",
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c4"
    ],
    availabilities: [
      {
        weekDay: "WEDNESDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "TUESDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c5"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a482",
    name: "Dra. Rodríguez Martínez",
    userId: "6a28b7d2f3aeaf37c428a38f",
    registration: "REG1017",
    proceduresCodes: [
      "CONS001",
      "CONS007",
      "PROC003",
      "CONS005",
      "LAB001",
      "CONS008"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c6",
      "6a28b7d2f3aeaf37c428a3c4",
      "6a28b7d2f3aeaf37c428a3c8"
    ],
    availabilities: [
      {
        weekDay: "WEDNESDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "THURSDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "SATURDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "MONDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "TUESDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "SATURDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      },
      {
        weekDay: "MONDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c6"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a48d",
    name: "Dr. López López",
    userId: "6a28b7d2f3aeaf37c428a390",
    registration: "REG1018",
    proceduresCodes: [
      "LAB001",
      "CONS002",
      "CONS008",
      "CONS001",
      "CONS007",
      "CONS006",
      "CONS005"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c4"
    ],
    availabilities: [
      {
        weekDay: "FRIDAY",
        startTime: "10:00",
        endTime: "12:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "08:00",
        endTime: "10:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "TUESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "TUESDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      }
    ]
  },
  {
    id: "6a28b7d2f3aeaf37c428a496",
    name: "Dra. Fernández Fernández",
    userId: "6a28b7d2f3aeaf37c428a391",
    registration: "REG1019",
    proceduresCodes: [
      "CONS006",
      "CONS004",
      "PROC002",
      "CONS008",
      "CONS007",
      "PROC003"
    ],
    headquartersIds: [
      "6a28b7d2f3aeaf37c428a3c7",
      "6a28b7d2f3aeaf37c428a3c8",
      "6a28b7d2f3aeaf37c428a3c4"
    ],
    availabilities: [
      {
        weekDay: "SATURDAY",
        startTime: "16:00",
        endTime: "18:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "MONDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "17:00",
        endTime: "19:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c4"
      },
      {
        weekDay: "FRIDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "09:00",
        endTime: "11:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "SATURDAY",
        startTime: "15:00",
        endTime: "17:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "MONDAY",
        startTime: "14:00",
        endTime: "16:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "THURSDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c7"
      },
      {
        weekDay: "WEDNESDAY",
        startTime: "11:00",
        endTime: "13:00",
        headquarterId: "6a28b7d2f3aeaf37c428a3c8"
      }
    ]
  }
]