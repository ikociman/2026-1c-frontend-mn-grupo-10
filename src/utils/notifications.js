const TYPE_CONFIG = {
  appointment_reminder: {
    iconType: 'calendar',
    iconClass: 'bg-blue',
    title: 'Recordatorio de turno',
  },
  appointment_booked: {
    iconType: 'briefcase',
    iconClass: 'bg-brown',
    title: 'Nuevo turno reservado',
  },
  reschedule_proposed: {
    iconType: 'calendar',
    iconClass: 'bg-blue',
    title: 'Propuesta de reprogramación',
  },
  appointment_cancelled: {
    iconType: 'calendar',
    iconClass: 'bg-yellow',
    title: 'Turno cancelado',
  },
  general: {
    iconType: 'bell',
    iconClass: 'bg-yellow',
    title: 'Aviso',
  },
};

export function formatRelativeTime(dateStr) {
  if (!dateStr) return '';
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Hace un momento';
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `Hace ${diffH} h`;
  const diffD = Math.floor(diffH / 24);
  return `Hace ${diffD} d`;
}

export function formatFullDateTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const datePart = date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timePart = date.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${datePart} ${timePart}hs`;
}

export function mapApiNotification(n) {
  const config = TYPE_CONFIG[n.type] ?? TYPE_CONFIG.general;
  return {
    id: n.id,
    type: n.type ?? 'general',
    iconType: config.iconType,
    iconClass: config.iconClass,
    title: config.title,
    description: n.message,
    time: formatRelativeTime(n.createdAt),
    createdAt: n.createdAt,
    isUnread: n.state === 'UNREAD',
  };
}

export function getUnreadCount(notifications) {
  return notifications.filter((n) => n.isUnread).length;
}
