"use client";

import React, { useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import CompanyDetailsSelect from "@/components/CompanyDetailsSelect";
import styles from "./CollectingPointsConfiguration.module.css";

export default function CollectingPointsConfigurationPage() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [modalCompany, setModalCompany] = useState([]);
  const [collectingPointName, setCollectingPointName] = useState("");
  const [collectingPointAddress, setCollectingPointAddress] = useState("");
  const [collectingPointNumber, setCollectingPointNumber] = useState("");

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitModal = (e) => {
    e.preventDefault();
    // UI interface only
    setIsModalOpen(false);
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="collecting-points-title"
      >
        <h1 id="collecting-points-title" className={styles.heading}>
          Collecting Points Configuration
        </h1>

        <div className={styles.controlsRow}>
          <div className={styles.fieldGroup}>
            <label htmlFor="location-vs-office-select" className={styles.label}>
              Location
            </label>
            <VsOfficeSelect
              id="location-vs-office-select"
              value={selectedLocation}
              onChange={setSelectedLocation}
            />
          </div>

          <CompanyDetailsSelect
            id="filter-company-details-select"
            label="Company Details"
            value={selectedCompanies}
            onChange={setSelectedCompanies}
            multiple={true}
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
            onClick={openModal}
          >
            Add new collecting Point
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Created By</th>
                <th scope="col">Created Date</th>
                <th scope="col">Collecting Company</th>
                <th scope="col">Collecting Point</th>
                <th scope="col">Collecting Number</th>
                <th scope="col">Collecting Address</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>

      {isModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-collecting-point-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="add-collecting-point-title" className={styles.modalTitle}>
                Add New Collecting Point
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={closeModal}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitModal}>
              <div className={styles.modalBody}>
                <div className={styles.detailsBox}>
                  <h3 className={styles.detailsHeading}>
                    Collecting Point Details
                  </h3>

                  <div className={styles.modalGrid}>
                    <CompanyDetailsSelect
                      id="modal-company-details-select"
                      label="Company Details"
                      value={modalCompany}
                      onChange={setModalCompany}
                      required={true}
                      multiple={false}
                    />

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="collecting-point-name"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Collecting Point Name
                      </label>
                      <input
                        id="collecting-point-name"
                        type="text"
                        className={styles.textInput}
                        value={collectingPointName}
                        onChange={(e) => setCollectingPointName(e.target.value)}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="collecting-point-address"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Collecting Point Address
                      </label>
                      <input
                        id="collecting-point-address"
                        type="text"
                        className={styles.textInput}
                        value={collectingPointAddress}
                        onChange={(e) =>
                          setCollectingPointAddress(e.target.value)
                        }
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="collecting-point-number"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Collecting Point Number
                      </label>
                      <input
                        id="collecting-point-number"
                        type="text"
                        className={styles.textInput}
                        value={collectingPointNumber}
                        onChange={(e) =>
                          setCollectingPointNumber(e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button type="submit" className={styles.submitBtn}>
                  Submit
                </button>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}