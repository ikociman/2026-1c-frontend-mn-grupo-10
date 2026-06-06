import React from "react";
import styles from "./Modal.module.css";

export default function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div className={styles.modalBox} role="dialog" aria-modal="true">
                <div className={styles.header}>
                    <h3 className={styles.title}>{title}</h3>
                    <button type="button" className={styles.closeButton} onClick={onClose}>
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