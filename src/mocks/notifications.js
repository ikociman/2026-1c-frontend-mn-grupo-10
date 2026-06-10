export const NOTIFICATIONS_LIST = [
  {
    id: 1,
    iconType: 'calendar',
    iconClass: 'bg-blue',
    title: 'Cita confirmada',
    description:
      'Tu cita con el Dr. Alejandro Torres para Cardiología ha sido confirmada para el 12 de Octubre a las 10:00 AM.',
    time: 'Hace 10 min',
    isUnread: true,
  },
  {
    id: 2,
    iconType: 'briefcase',
    iconClass: 'bg-brown',
    title: 'Resultados disponibles',
    description:
      'Tus análisis de laboratorio del día 05/10 ya están disponibles en tu portal de paciente.',
    time: 'Hace 2 horas',
    isUnread: true,
  },
  {
    id: 3,
    iconType: 'bell',
    iconClass: 'bg-yellow',
    title: 'Recordatorio de Medicación',
    description:
      'Es momento de tomar tu dosis de Enalapril 10mg. No olvides registrarla.',
    time: 'Hace 5 horas',
    isUnread: true,
  },
];

export const getUnreadCount = (notifications) =>
  notifications.filter((n) => n.isUnread).length;
