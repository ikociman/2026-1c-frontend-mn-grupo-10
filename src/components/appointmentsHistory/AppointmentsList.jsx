import { CalendarX } from "lucide-react";
import AppointmentItem from "./AppointmentItem.jsx";
import AppointmentItemSkeleton from "./AppointmentItemSkeleton.jsx";
import {
  getPatientAppointmentDisplayParts,
  getPatientAppointmentLocation,
  getPatientAppointmentType,
  mapPatientStateToListStatus,
} from "../../utils/patientAppointments";
import styles from "./AppointmentsList.module.css";

const fakeSkeletons = [1, 2, 3];

const AppointmentsList = ({ isLoading, appointments, activeTab, onReviewClick }) => {
  if (isLoading) {
    return (
      <div className={styles.listContainer} role="region" aria-label="Cargando citas" aria-busy={true}>
        {fakeSkeletons.map((num, index) => (
          <AppointmentItemSkeleton key={num} isLast={index === fakeSkeletons.length - 1} />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.emptyState}>
          <CalendarX size={48} className={styles.emptyIcon} aria-hidden={true} />
          <p>No tienes citas {activeTab === "upcoming" ? "programadas" : "en tu historial"}.</p>
        </div>
      </div>
    );
  }

  return (
    <ul className={styles.listContainer} role="list">
      {appointments.map((appointment, index) => {
        const dateInfo = getPatientAppointmentDisplayParts(appointment.dateHour);

        return (
          <li key={appointment.id}>
            <AppointmentItem
              doctor={appointment.doctor.name}
              specialty={appointment.procedure.description}
              type={getPatientAppointmentType(appointment)}
              day={dateInfo.day}
              month={dateInfo.month}
              year={dateInfo.year}
              time={dateInfo.time}
              location={getPatientAppointmentLocation(appointment)}
              status={mapPatientStateToListStatus(appointment.state)}
              isLast={index === appointments.length - 1}
              onReviewClick={() => onReviewClick(appointment)}
            />
          </li>
        );
      })}
    </ul>
  );
};

export default AppointmentsList;
