"use client";

import styles from "./Modal.module.css";

export default function Modal({
  isOpen,
  onClose,
  title,
  size = "md",
  footer,
  headerVariant = "default",
  children,
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div
        className={`${styles.modalDialog} ${styles[size] || ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`${styles.modalHeader} ${
            headerVariant === "danger" ? styles.modalHeaderDanger : ""
          }`}
        >
          <h3 className={styles.modalTitle}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={styles.modalCloseBtn}
          >
            &times;
          </button>
        </div>

        <div className={styles.modalBody}>{children}</div>

        {footer && <div className={styles.modalFooter}>{footer}</div>}
      </div>
    </div>
  );
}
