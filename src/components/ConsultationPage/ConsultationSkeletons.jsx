import styles from './ConsultationSkeletons.module.css';

export const PatientProfileSkeleton = () => (
  <div className={styles.card}>
    <div className={styles.patientHeader}>
      <div className={`${styles.avatarSkeleton} ${styles.pulse}`}></div>
      <div className={styles.titlesGroup}>
        <div className={`${styles.textLine} ${styles.w60} ${styles.h5} ${styles.pulse}`}></div>
        <div className={`${styles.textLine} ${styles.w40} ${styles.pulse}`}></div>
      </div>
    </div>
    
    <div className={styles.detailsGroup}>
      {[1, 2, 3].map(i => (
        <div key={i} className={styles.detailRow}>
          <div className={`${styles.textLine} ${styles.w20} ${styles.pulse}`}></div>
          <div className={`${styles.textLine} ${styles.w30} ${styles.pulse}`}></div>
        </div>
      ))}
    </div>
    
    <div className={`${styles.buttonSkeleton} ${styles.pulse}`}></div>
  </div>
);

export const AppointmentDetailsSkeleton = () => (
  <div className={styles.card}>
    <div className={`${styles.textLine} ${styles.w50} ${styles.mb4} ${styles.pulse}`}></div>
    
    {[1, 2].map(i => (
      <div key={i} className={styles.turnInfoGroup}>
        <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
        <div className={styles.titlesGroup}>
          <div className={`${styles.textLine} ${styles.w40} ${styles.pulse}`}></div>
          <div className={`${styles.textLine} ${styles.w90} ${styles.pulse}`}></div>
          {i === 2 && <div className={`${styles.textLine} ${styles.w70} ${styles.pulse}`}></div>}
        </div>
      </div>
    ))}
  </div>
);

export const ClinicalEvolutionSkeleton = () => (
  <div className={styles.card}>
    <div className={styles.cardHeader}>
      <div className={`${styles.textLine} ${styles.w30} ${styles.h6} ${styles.pulse}`}></div>
    </div>
    
    <div className={`${styles.textareaSkeleton} ${styles.pulse}`}></div>
    
    <div className={styles.editorToolbar}>
      <div className={styles.iconsGroup}>
        <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
        <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
      </div>
      <div className={`${styles.saveBtnSkeleton} ${styles.pulse}`}></div>
    </div>

    <div className={styles.lastVisitSection}>
      <div className={`${styles.textLine} ${styles.w30} ${styles.mb2} ${styles.pulse}`}></div>
      <div className={`${styles.quoteBoxSkeleton} ${styles.pulse}`}></div>
    </div>
  </div>
);

export const PrescriptionsSkeleton = () => (
  <div className={`${styles.card} ${styles.hFull}`}>
    <div className={styles.cardHeaderBetween}>
      <div className={`${styles.textLine} ${styles.w40} ${styles.h6} ${styles.pulse}`}></div>
      <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
    </div>
    <div className={`${styles.dashedBoxSkeleton} ${styles.pulse}`}></div>
  </div>
);

export const StudiesSkeleton = () => (
  <div className={`${styles.card} ${styles.hFull}`}>
    <div className={styles.cardHeaderBetween}>
      <div className={`${styles.textLine} ${styles.w50} ${styles.h6} ${styles.pulse}`}></div>
      <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
    </div>
    
    <div className={styles.fileList}>
      {[1, 2].map(i => (
        <div key={i} className={styles.fileItemSkeleton}>
          <div className={styles.fileLeft}>
            <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
            <div className={`${styles.textLine} ${styles.w40} ${styles.pulse}`} style={{ margin: 0 }}></div>
          </div>
          <div className={styles.fileRight}>
            <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
            <div className={`${styles.iconSkeleton} ${styles.pulse}`}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);