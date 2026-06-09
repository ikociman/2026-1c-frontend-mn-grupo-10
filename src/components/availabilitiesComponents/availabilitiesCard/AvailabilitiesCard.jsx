import React from "react";
import styles from "./availabilitiesCard.module.css";

export default function AvailabilitiesCard({ dayGroup, onAction }) {
    const hasBlocks = dayGroup.bloques && dayGroup.bloques.length > 0;
    const totalBloques = dayGroup.bloques ? dayGroup.bloques.length : 0;

    let badgeText = "Sin configurar";
    if (hasBlocks) {
        badgeText = totalBloques === 1 ? "1 franja configurada" : `${totalBloques} franjas configuradas`;
    }

    return (
        <div className={styles.dayCard}>
            <div className={styles.dayHeader}>
                <h2 className={styles.dayTitle}>
                    {dayGroup.dia}
                    {dayGroup.fecha && (
                        <span className={styles.dayDate}>
                            ({dayGroup.fecha.split('-').reverse().slice(0, 2).join('/')})
                        </span>
                    )}
                </h2>
                <span className={`${styles.blockCountBadge} ${!hasBlocks ? styles.badgeEmpty : ""}`}>
                    {badgeText}
                </span>
            </div>

            <div className={styles.dayContent}>
                {hasBlocks ? (
                    <div className={styles.blocksList}>
                        {dayGroup.bloques.map((bloque) => (
                            <div key={bloque.id} className={styles.blockRow}>
                                <div className={styles.blockInfoColumn}>
                                    <div className={styles.clockIconContainer}>
                                        <span aria-hidden="true">🕒</span>
                                    </div>

                                    <div>
                                        <p className={styles.blockTime}>{bloque.hora}</p>
                                        <p className={styles.blockPlace}>
                                            <span className={styles.mapPin}>📍</span> {bloque.lugar}
                                        </p>
                                    </div>
                                </div>

                                <div className={styles.blockActionsColumn}>
                                    <span className={`${styles.typeTag} ${bloque.tipo === "Presencial" ? styles.typePresencial : styles.typeVirtual}`}>
                                        {bloque.tipo}
                                    </span>
                                    <button
                                        type="button"
                                        className={styles.iconActionButton}
                                        onClick={() => onAction("EDITAR_DISPONIBILIDAD", bloque)}
                                        aria-label="Editar disponibilidad"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        type="button"
                                        className={`${styles.iconActionButton} ${styles.deleteButton}`}
                                        onClick={() => onAction("ELIMINAR_DISPONIBILIDAD", bloque)}
                                        aria-label="Eliminar disponibilidad"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyDayState}>
                        <div className={styles.emptyIconContainer}>
                            <span aria-hidden="true">📅</span>
                        </div>
                        <p className={styles.emptyText}>No hay franjas de disponibilidad configuradas para este día.</p>
                    </div>
                )}
            </div>
        </div>
    );
}