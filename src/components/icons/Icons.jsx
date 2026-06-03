const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function CalendarIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function GlobeIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function MedicalBagIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M6 8h12v12H6z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <path d="M12 12v4M10 14h4" />
    </svg>
  );
}

export function DocumentIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

export function VideoIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function AlertIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

export function InfoIcon(props) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}

const QUICK_ACTION_ICONS = {
  bag: MedicalBagIcon,
  document: DocumentIcon,
  video: VideoIcon,
};

export function QuickActionIcon({ name, ...props }) {
  const Icon = QUICK_ACTION_ICONS[name];
  return Icon ? <Icon {...props} /> : null;
}

const NOTIFICATION_ICONS = {
  success: CheckIcon,
  warning: AlertIcon,
  info: InfoIcon,
};

export function NotificationIcon({ type, ...props }) {
  const Icon = NOTIFICATION_ICONS[type] ?? InfoIcon;
  return <Icon {...props} />;
}
