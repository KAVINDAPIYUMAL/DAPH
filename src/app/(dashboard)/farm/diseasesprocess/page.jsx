"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./DiseasesProcess.module.css";

export default function DiseasesProcessPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedFarmDetail, setSelectedFarmDetail] = useState("");

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddDisease = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.card} aria-labelledby="diseases-process-title">
        <h1 id="diseases-process-title" className={styles.heading}>
          Diseases Process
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

          <button
            type="button"
            className={styles.viewBtn}
            onClick={handleViewData}
          >
            View data
          </button>

          <button
            type="button"
            className={styles.addBtn}
            onClick={handleAddDisease}
          >
            <span aria-hidden="true">+</span>
            <span>Add Disease</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Animal Reg.</th>
                <th scope="col">Disease</th>
                <th scope="col">Start Date</th>
                <th scope="col">Terminate Date</th>
                <th scope="col">Animal Count</th>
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