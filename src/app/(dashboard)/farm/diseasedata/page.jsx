"use client";

import React from "react";
import styles from "./diseasedata.module.css";

export default function DiseaseDataPage() {
  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Disease Spread View Islandwide</h1>

        <div
          className={styles.mapCanvas}
          role="region"
          aria-label="Disease Spread View Islandwide Map"
        >
          <div className={styles.errorState}>
            <div className={styles.errorIcon} aria-hidden="true">
              !
            </div>
            <h2 className={styles.errorTitle}>Oops! Something went wrong.</h2>
            <p className={styles.errorSubtitle}>
              This page didn&apos;t load Google Maps correctly. See the
              JavaScript console for technical details.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}