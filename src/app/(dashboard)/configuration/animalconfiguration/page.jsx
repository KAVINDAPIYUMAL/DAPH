"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./AnimalConfiguration.module.css";

const FARM_DETAILS_OPTIONS = [];

export default function AnimalConfigurationPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedFarmDetail, setSelectedFarmDetail] = useState("");
  const [isFarmOpen, setIsFarmOpen] = useState(false);
  const [farmSearch, setFarmSearch] = useState("");
  const farmDropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        farmDropdownRef.current &&
        !farmDropdownRef.current.contains(event.target)
      ) {
        setIsFarmOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredFarms = FARM_DETAILS_OPTIONS.filter((item) =>
    item.toLowerCase().includes(farmSearch.toLowerCase().trim())
  );

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddAnimal = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="animal-configuration-title"
      >
        <h1 id="animal-configuration-title" className={styles.heading}>
          Animal Configuration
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

          <div className={styles.fieldGroup} ref={farmDropdownRef}>
            <label htmlFor="farm-details-trigger" className={styles.label}>
              Farm Details
            </label>

            <div className={styles.dropdownWrapper}>
              <button
                id="farm-details-trigger"
                type="button"
                className={`${styles.dropdownTrigger} ${
                  isFarmOpen ? styles.dropdownTriggerOpen : ""
                }`}
                onClick={() => setIsFarmOpen((prev) => !prev)}
                aria-expanded={isFarmOpen}
              >
                <span
                  className={
                    selectedFarmDetail
                      ? styles.selectedText
                      : styles.placeholderText
                  }
                >
                  {selectedFarmDetail || "choose one of the following"}
                </span>
                <span className={styles.chevron} aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              {isFarmOpen && (
                <div className={styles.dropdownMenu}>
                  <input
                    type="text"
                    className={styles.searchInput}
                    value={farmSearch}
                    onChange={(e) => setFarmSearch(e.target.value)}
                    aria-label="Search farm details"
                    autoFocus
                  />

                  {filteredFarms.length > 0 && (
                    <div className={styles.optionsList}>
                      {filteredFarms.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`${styles.optionItem} ${
                            selectedFarmDetail === item
                              ? styles.optionItemActive
                              : ""
                          }`}
                          onClick={() => {
                            setSelectedFarmDetail(item);
                            setIsFarmOpen(false);
                          }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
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
            onClick={handleAddAnimal}
          >
            <span aria-hidden="true">+</span>
            <span>Add Animal</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Id</th>
                <th scope="col">Animal Reg.</th>
                <th scope="col">Type</th>
                <th scope="col">VS Office</th>
                <th scope="col">Farm Reg.</th>
                <th scope="col">Breed</th>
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