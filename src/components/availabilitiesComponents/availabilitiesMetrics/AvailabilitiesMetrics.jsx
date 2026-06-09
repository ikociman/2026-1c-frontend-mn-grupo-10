import React from "react";
import styles from "./availabilitiesMetrics.module.css";

export default function AvailabilitiesMetrics({ totalHours }) {
    return (
        <article className={styles.kpiCard}>
            <p className={styles.kpiLabel}>HORAS HABILITADAS (SEMANA)</p>
            <p className={styles.kpiValue}>
                {totalHours} <span className={styles.kpiUnit}>hrs</span>
            </p>
        </article>
    );
}