import { BellRing, Briefcase, Calendar } from 'lucide-react';

const ICONS = {
  calendar: Calendar,
  briefcase: Briefcase,
  bell: BellRing,
};

export function getNotificationIcon(iconType) {
  const Icon = ICONS[iconType];
  return Icon ? <Icon size={20} color="white" aria-hidden="true" /> : null;
}
