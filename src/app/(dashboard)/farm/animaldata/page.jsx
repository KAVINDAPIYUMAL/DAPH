"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./animaldata.module.css";

export default function AnimalDataPage() {
  const [vsOffice, setVsOffice] = useState("");
  const [farmDetail, setFarmDetail] = useState("");
  const [animalDetail, setAnimalDetail] = useState("");
  const [basicDetailsText, setBasicDetailsText] = useState("");

  const [aiRows, setAiRows] = useState([]);
  const [vaccinationRows, setVaccinationRows] = useState([]);
  const [diseaseRows, setDiseaseRows] = useState([]);

  const handleViewData = () => {
    // Backend / API data fetching will be hooked up here later
    setAiRows([]);
    setVaccinationRows([]);
    setDiseaseRows([]);
  };

  return (
    <div className={styles.pageContainer}>
      {/* Top Filter Card */}
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Farm Dashboard</h1>

        <div className={styles.filterGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vsOffice" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect value={vsOffice} onChange={setVsOffice} />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="farmDetail" className={styles.label}>
              Farm Details
            </label>
            <select
              id="farmDetail"
              value={farmDetail}
              onChange={(e) => setFarmDetail(e.target.value)}
              className={styles.select}
            >
              <option value="">choose one of the following</option>
            </select>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="animalDetail" className={styles.label}>
              Animal Details
            </label>
            <select
              id="animalDetail"
              value={animalDetail}
              onChange={(e) => setAnimalDetail(e.target.value)}
              className={styles.select}
            >
              <option value="">choose one of the following</option>
            </select>
          </div>

          <div className={styles.actionGroup}>
            <button
              type="button"
              onClick={handleViewData}
              className={styles.viewDataBtn}
            >
              View data
            </button>
          </div>
        </div>
      </section>

      {/* Basic Details & Calving Card */}
      <section className={styles.card}>
        <div className={styles.twoColGrid}>
          <div className={styles.basicDetailsBox}>
            <h2 className={styles.boxTitle}>Basic Details</h2>
            <textarea
              aria-label="Basic Details"
              value={basicDetailsText}
              onChange={(e) => setBasicDetailsText(e.target.value)}
              className={styles.basicDetailsTextarea}
            />
          </div>

          <div className={styles.calvingBox}>
            <h2 className={styles.boxTitle}>Calving</h2>
            <div className={styles.calvingCenterLine} />
            <div className={styles.calvingBottomDivider} />
          </div>
        </div>
      </section>

      {/* AI Detail list Card */}
      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>AI Detail list</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>AI Id</th>
                <th>Animal Reg.</th>
                <th>Type</th>
                <th>VS Office</th>
                <th>Farm Reg.</th>
                <th>Action date</th>
                <th>Completed Action</th>
                <th>Next Date</th>
              </tr>
            </thead>
            <tbody>
              {aiRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={8} className={styles.emptyCell} />
                </tr>
              ) : (
                aiRows.map((row) => (
                  <tr key={row.aiId}>
                    <td>{row.aiId}</td>
                    <td>{row.animalReg}</td>
                    <td>{row.type}</td>
                    <td>{row.vsOffice}</td>
                    <td>{row.farmReg}</td>
                    <td>{row.actionDate}</td>
                    <td>{row.completedAction}</td>
                    <td>{row.nextDate}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Vaccination Detail list Card */}
      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Vaccination Detail list</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Vaccine Id</th>
                <th>Animal Reg.</th>
                <th>Vaccine</th>
                <th>Vaccinated By</th>
                <th>Vaccinated Date</th>
              </tr>
            </thead>
            <tbody>
              {vaccinationRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={5} className={styles.emptyCell} />
                </tr>
              ) : (
                vaccinationRows.map((row) => (
                  <tr key={row.vaccineId}>
                    <td>{row.vaccineId}</td>
                    <td>{row.animalReg}</td>
                    <td>{row.vaccine}</td>
                    <td>{row.vaccinatedBy}</td>
                    <td>{row.vaccinatedDate}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Disease Detail list Card */}
      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Disease Detail list</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Disease Id</th>
                <th>Animal Reg.</th>
                <th>Disease</th>
                <th>Reported By</th>
                <th>Reported Date</th>
                <th>Current Status</th>
                <th>Start Date</th>
                <th>Terminate Date</th>
              </tr>
            </thead>
            <tbody>
              {diseaseRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={8} className={styles.emptyCell} />
                </tr>
              ) : (
                diseaseRows.map((row) => (
                  <tr key={row.diseaseId}>
                    <td>{row.diseaseId}</td>
                    <td>{row.animalReg}</td>
                    <td>{row.disease}</td>
                    <td>{row.reportedBy}</td>
                    <td>{row.reportedDate}</td>
                    <td>{row.currentStatus}</td>
                    <td>{row.startDate}</td>
                    <td>{row.terminateDate}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}