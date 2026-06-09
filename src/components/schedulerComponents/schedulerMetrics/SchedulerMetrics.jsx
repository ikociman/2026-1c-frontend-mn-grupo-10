import React from "react";
import styles from "./SchedulerMetrics.module.css";

export default function SchedulerMetrics({ totalCount, waitingCount }) {
    return (
        <div className={styles.kpis}>
            <article className={`${styles.kpiCard} ${styles.kpiCardPrimary}`}>
                <p className={styles.kpiLabel}>HOY</p>
                <p className={styles.kpiValue}>{totalCount}</p>
            </article>
            <article className={styles.kpiCard}>
                <p className={styles.kpiLabel}>EN ESPERA</p>
                <p className={styles.kpiValue}>{waitingCount}</p>
            </article>
        </div>
    );
}