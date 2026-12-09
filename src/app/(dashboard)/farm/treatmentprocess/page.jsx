"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import DrugsSelect from "@/components/DrugsSelect";
import styles from "./TreatmentProcess.module.css";

export default function TreatmentProcessPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedDrugs, setSelectedDrugs] = useState([]);

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddTreatment = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="treatment-process-title"
      >
        <h1 id="treatment-process-title" className={styles.heading}>
          Treatement Process View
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

          <DrugsSelect
            id="sub-category-drugs-select"
            label="Sub Category"
            value={selectedDrugs}
            onChange={setSelectedDrugs}
          />

          <button
            type="button"
            className={styles.viewBtn}
            onClick={handleViewData}
          >
            View data
          </button>

          <div className={styles.spacer} />

          <button
            type="button"
            className={styles.addBtn}
            onClick={handleAddTreatment}
          >
            <span aria-hidden="true">+</span>
            <span>Add Treatement</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Treatment ID</th>
                <th scope="col">Farm Reg.</th>
                <th scope="col">Disease</th>
                <th scope="col">Drug</th>
                <th scope="col">Used Amount (ml)</th>
                <th scope="col">Treatment Date</th>
                <th scope="col">Treatement By</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}