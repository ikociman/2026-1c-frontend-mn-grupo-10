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
