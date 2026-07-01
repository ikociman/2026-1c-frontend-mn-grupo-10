import { useId } from "react";
import useFocusTrap from "@/hooks/useFocusTrap";
import styles from "./Modal.module.css";

export default function Modal({ isOpen, onClose, title, children }) {
    const modalRef = useFocusTrap(isOpen, onClose);
    const titleId = useId();

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div
                ref={modalRef}
                className={styles.modalBox}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
            >
                <div className={styles.header}>
                    <h3 id={titleId} className={styles.title}>{title}</h3>
                    <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Cerrar modal">
                        ✕
                    </button>
                </div>
                <div className={styles.content}>
                    {children}
                </div>
            </div>
        </div>
    );
}
