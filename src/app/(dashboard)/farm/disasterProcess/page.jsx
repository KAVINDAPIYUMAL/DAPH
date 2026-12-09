"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import DisasterSelect from "@/components/DisasterSelect";
import styles from "./DisasterProcess.module.css";

export default function DisasterProcessPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedFarmDetail, setSelectedFarmDetail] = useState("");
  const [selectedDisasterDetail, setSelectedDisasterDetail] = useState("");

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleUpdateDisaster = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.card} aria-labelledby="disaster-process-title">
        <h1 id="disaster-process-title" className={styles.heading}>
          Disaster Process
        </h1>

        <div className={styles.controlsRow}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vs-office-select" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect
              id="vs-office-select"
              value={selectedVsOffice}
              onChange={setSelectedVsOffice}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="farm-details-select" className={styles.label}>
              Farm Details
            </label>
            <select
              id="farm-details-select"
              className={styles.selectInput}
              value={selectedFarmDetail}
              onChange={(e) => setSelectedFarmDetail(e.target.value)}
            >
              <option value="">choose one of the following</option>
            </select>
          </div>

          <div className={styles.fieldGroup}>
            <DisasterSelect
              id="disaster-details-select"
              value={selectedDisasterDetail}
              onChange={setSelectedDisasterDetail}
            />
          </div>

          <button
            type="button"
            className={styles.viewBtn}
            onClick={handleViewData}
          >
            View data
          </button>

          <button
            type="button"
            className={styles.updateBtn}
            onClick={handleUpdateDisaster}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            <span>Update Disaster</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Farm Reg.</th>
                <th scope="col">Disaster</th>
                <th scope="col">Effected Date</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}