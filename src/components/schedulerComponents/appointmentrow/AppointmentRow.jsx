import React from "react";
import { Link } from "react-router-dom";
import Button from "../../ui/Button.jsx";
import styles from "./AppointmentRow.module.css";

const statusClassByValue = {
    "En espera": styles.statusWaiting,
    "En consulta": styles.statusInProgress,
    Realizado: styles.statusDone,
    Cancelado: styles.statusCanceled,
};

const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export default function AppointmentRow({ appointment, onSelectReschedule, onAtender }) {
    const isReschedulable = appointment.status !== "Cancelado" && appointment.status !== "Realizado";

    return (
        <tr>
            <td className={styles.time}>{appointment.time}</td>
            <td>
                <p className={styles.patientName}>{appointment.patient}</p>
                <p className={styles.patientDni}>
                    Fecha: {formatDate(appointment.date)} · {appointment.dni}
                </p>
            </td>
            <td>{appointment.insurance}</td>
            <td>
                <span className={styles.typeTag}>
                    <span className={styles.typeIcon} aria-hidden="true" />
                    {appointment.type}
                </span>
            </td>
            <td>
                <span className={`${styles.statusChip} ${statusClassByValue[appointment.status]}`}>
                    {appointment.status}
                </span>
            </td>
            <td>
                <div className={styles.actionsContainer}>
                    <div className={styles.primaryActionWrap}>
                        {appointment.actionVariant === "primary" && (
                            <Button
                                className={styles.rowPrimaryAction}
                                onClick={() => appointment.actionLabel === "Atender" ? onAtender(appointment) : null}
                            >
                                {appointment.actionLabel}
                            </Button>
                        )}
                        {appointment.actionVariant === "secondary" && (
                            <Button variant="secondary" className={styles.rowSecondaryAction}>
                                {appointment.actionLabel}
                            </Button>
                        )}
                        {appointment.actionVariant === "link" && (
                            <Link to={`/resumen/${appointment.dni}`} className={styles.rowLinkAction}>
                                {appointment.actionLabel}
                            </Link>
                        )}
                    </div>

                    {isReschedulable && (
                        <button
                            type="button"
                            className={styles.rowMenuAction}
                            aria-label="Reagendar turno"
                            title="Reagendar turno"
                            onClick={() => onSelectReschedule(appointment)}
                        >
                            <span aria-hidden="true">•••</span>
                        </button>
                    )}
                </div>
            </td>
        </tr>
    );
}