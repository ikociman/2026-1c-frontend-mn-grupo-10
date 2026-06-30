import { Link } from "react-router-dom";
import { QUICK_ACTIONS } from "@/mocks/quickActions.js";
import { QuickActionIcon } from "@/components/icons/Icons";
import { Card } from "@/components/ui";
import styles from "./ActionButtons.module.css";

const ACTION_ROUTES = {
  appointments: "/turnos",
};

export default function ActionButtons() {
  return (
    <div className={styles.grid} role="list" aria-label="Acciones rápidas">
      {QUICK_ACTIONS.map(({ id, label, icon }) => {
        const route = ACTION_ROUTES[id];

        if (route) {
          return (
            <Link
              key={id}
              to={route}
              className={styles.action}
              role="listitem"
              aria-label={label}
            >
              <Card className={styles.card}>
                <QuickActionIcon name={icon} className={styles.icon} />
                <span className={styles.label}>{label}</span>
              </Card>
            </Link>
          );
        }

        return (
          <button
            key={id}
            type="button"
            className={styles.action}
            role="listitem"
            aria-label={label}
          >
            <Card className={styles.card}>
              <QuickActionIcon name={icon} className={styles.icon} />
              <span className={styles.label}>{label}</span>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
