"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./farmapproval.module.css";

export default function FarmApprovalPage() {
  const [vsOffice, setVsOffice] = useState("");
  const [approvalRows, setApprovalRows] = useState([]);

  const handleViewData = () => {
    // Backend / API data fetching will be hooked up here later
    setApprovalRows([]);
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Farm Approval</h1>

        <div className={styles.filterRow}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vsOffice" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect value={vsOffice} onChange={setVsOffice} />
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

        <div className={styles.divider} />

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>farm id</th>
                <th>Registration</th>
                <th>VS Office</th>
                <th>Name</th>
                <th>NIC</th>
                <th>Farm Status</th>
              </tr>
            </thead>
            <tbody>
              {approvalRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={6} className={styles.emptyCell} />
                </tr>
              ) : (
                approvalRows.map((row) => (
                  <tr key={row.farmId}>
                    <td>{row.farmId}</td>
                    <td>{row.registration}</td>
                    <td>{row.vsOffice}</td>
                    <td>{row.name}</td>
                    <td>{row.nic}</td>
                    <td>{row.farmStatus}</td>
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