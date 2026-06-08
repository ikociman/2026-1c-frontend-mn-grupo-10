import React from "react";
import styles from "./DayCard.module.css";

export default function DayCard({ dayGroup, onAction }) {
    const hasBlocks = dayGroup.bloques.length > 0;

    return (
        <div className={styles.dayCard}>
            <div className={styles.dayHeader}>
                <h2 className={styles.dayTitle}>{dayGroup.dia}</h2>
                <span className={`${styles.blockCountBadge} ${!hasBlocks ? styles.badgeEmpty : ""}`}>
                    {hasBlocks ? `${dayGroup.bloques.length} Bloques` : "Sin asignar"}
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
                                        onClick={() => onAction("EDITAR_BLOQUE", bloque)}
                                        aria-label="Editar bloque"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        type="button"
                                        className={`${styles.iconActionButton} ${styles.deleteButton}`}
                                        onClick={() => onAction("ELIMINAR_BLOQUE", bloque)}
                                        aria-label="Eliminar bloque"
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
                        <p className={styles.emptyText}>No hay disponibilidad configurada para este día.</p>
                        <button
                            type="button"
                            className={styles.addBlockLinkButton}
                            onClick={() => onAction("ANADIR_BLOQUE_DIA", dayGroup.dia)}
                        >
                            + Añadir bloque
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}