import { CalendarX } from "lucide-react";
import AvailabilityItem from "./AvailabilityItem";
import { WEEK_DAYS } from "../../mocks/doctorAvailabilities";
import styles from "./AvailabilitiesList.module.css";

export default function AvailabilitiesList({ availabilityEntries,
                                               headquartersById,
                                               onEdit,
                                               onDelete,
                                               isLoading}) {
  if (availabilityEntries.length === 0) {
    return (
      <div className={styles.empty} role="status">
        <CalendarX size={32} aria-hidden={true} />
        <h3>No encontramos disponibilidades</h3>
        <p>Probá ajustar la búsqueda o agregá una nueva franja horaria.</p>
      </div>
    );
  }

  const groups = WEEK_DAYS.map((day) => ({
    day,
    entries: availabilityEntries.filter((entry) => entry.availability.weekDay === day.value),
  })).filter((group) => group.entries.length > 0);

  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <section key={group.day.value} className={styles.dayGroup} aria-labelledby={`day-${group.day.value}`}>
          <div className={styles.dayHeader}>
            <div>
              <span className={styles.dayKicker}>Dia de atencion</span>
              <h2 id={`day-${group.day.value}`}>{group.day.label}</h2>
            </div>
            <span className={styles.countBadge}>
              {group.entries.length} {group.entries.length === 1 ? "franja horaria" : "franjas horarias"}
            </span>
          </div>
          <ul className={styles.list} role="list">
            {group.entries.map(({ availability, sourceIndex }) => (
              <li key={`${availability.weekDay}-${availability.startTime}-${availability.headquarterId}-${sourceIndex}`}>
                <AvailabilityItem
                  availability={availability}
                  headquarter={headquartersById[availability.headquarterId]}
                  onEdit={() => onEdit(sourceIndex)}
                  onDelete={() => onDelete(sourceIndex)}
                  isLoading={isLoading}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
