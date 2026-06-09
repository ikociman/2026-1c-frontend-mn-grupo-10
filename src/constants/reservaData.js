export const sedes = [
    { id: 1, nombre: 'Sede Centro' },
    { id: 2, nombre: 'Sede Palermo' },
    { id: 3, nombre: 'Sede Belgrano' },
];

export const procedimientos = [
    { id: "64a1b2c3d4e5f6a7b8c9d0e1", code: "CARD001", name: "Consulta Cardiología", durationMinutes: 30, cost: 500 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e2", code: "CARD002", name: "Cirugía Cardiovascular", durationMinutes: 120, cost: 5000 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e3", code: "DERM001", name: "Consulta Dermatología", durationMinutes: 30, cost: 450 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e4", code: "DERM002", name: "Biopsia de Piel", durationMinutes: 45, cost: 1200 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e5", code: "LAB001", name: "Análisis de Sangre Completo", durationMinutes: 15, cost: 300 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e6", code: "IMG001", name: "Resonancia Magnética", durationMinutes: 60, cost: 3500 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e7", code: "IMG002", name: "Tomografía Computada", durationMinutes: 30, cost: 2800 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e8", code: "IMG003", name: "Ecografía Abdominal", durationMinutes: 20, cost: 800 },
    { id: "64a1b2c3d4e5f6a7b8c9d0e9", code: "PEDI001", name: "Consulta Pediatría", durationMinutes: 30, cost: 480 },
    { id: "64a1b2c3d4e5f6a7b8c9d0ea", code: "NEUR001", name: "Consulta Neurología", durationMinutes: 30, cost: 520 },
    { id: "64a1b2c3d4e5f6a7b8c9d0eb", code: "CIRG001", name: "Consulta Cirugía General", durationMinutes: 30, cost: 550 },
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
