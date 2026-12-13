"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import AnimalTypeSelect from "@/components/AnimalTypeSelect";
import styles from "./FarmConfiguration.module.css";

export default function FarmConfigurationPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedAnimalTypes, setSelectedAnimalTypes] = useState([]);

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddFarm = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="farm-configuration-title"
      >
        <h1 id="farm-configuration-title" className={styles.heading}>
          Farm Configuration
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

          <AnimalTypeSelect
            id="animal-type-select"
            label="Animal Type"
            value={selectedAnimalTypes}
            onChange={setSelectedAnimalTypes}
          />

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
            onClick={handleAddFarm}
          >
            <span aria-hidden="true">+</span>
            <span>Add Farm</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">farm id</th>
                <th scope="col">Animal Type</th>
                <th scope="col">Registration</th>
                <th scope="col">Registered Date</th>
                <th scope="col">VS Office</th>
                <th scope="col">Name</th>
                <th scope="col">NIC</th>
                <th scope="col">Farm Status</th>
                <th scope="col">Officer Entered By</th>
                <th scope="col">Area Code</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}