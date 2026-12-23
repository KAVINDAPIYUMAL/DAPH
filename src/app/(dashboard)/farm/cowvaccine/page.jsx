"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./VaccinationProcess.module.css";

const SUB_CATEGORIES = [
  "Anti-Rabies",
  "BQ",
  "FMD",
  "HS-Alum",
  "HS-Oil",
  "JE",
  "ND",
];

export default function VaccinationProcessPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [isSubCatOpen, setIsSubCatOpen] = useState(false);
  const [subCatSearch, setSubCatSearch] = useState("");
  const subCatRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (subCatRef.current && !subCatRef.current.contains(event.target)) {
        setIsSubCatOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredSubCategories = SUB_CATEGORIES.filter((item) =>
    item.toLowerCase().includes(subCatSearch.toLowerCase().trim())
  );

  const toggleSubCategory = (item) => {
    setSelectedSubCategories((prev) =>
      prev.includes(item) ? prev.filter((val) => val !== item) : [...prev, item]
    );
  };

  const handleSelectAll = () => {
    setSelectedSubCategories([...SUB_CATEGORIES]);
  };

  const handleDeselectAll = () => {
    setSelectedSubCategories([]);
  };

  const getSubCategoryDisplayText = () => {
    if (selectedSubCategories.length === 0) {
      return "choose one of the following";
    }
    if (selectedSubCategories.length === SUB_CATEGORIES.length) {
      return "All Selected";
    }
    return selectedSubCategories.join(", ");
  };

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddVaccine = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="vaccination-process-title"
      >
        <h1 id="vaccination-process-title" className={styles.heading}>
          Vaccination Process View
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

          <div className={styles.fieldGroup} ref={subCatRef}>
            <label htmlFor="sub-category-trigger" className={styles.label}>
              Sub Category
            </label>

            <div className={styles.dropdownWrapper}>
              <button
                id="sub-category-trigger"
                type="button"
                className={`${styles.dropdownTrigger} ${
                  isSubCatOpen ? styles.dropdownTriggerOpen : ""
                }`}
                onClick={() => setIsSubCatOpen((prev) => !prev)}
                aria-expanded={isSubCatOpen}
              >
                <span
                  className={
                    selectedSubCategories.length === 0
                      ? styles.placeholderText
                      : styles.selectedText
                  }
                >
                  {getSubCategoryDisplayText()}
                </span>
                <span className={styles.chevron} aria-hidden="true">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </span>
              </button>

              {isSubCatOpen && (
                <div className={styles.dropdownMenu}>
                  <input
                    type="text"
                    className={styles.searchInput}
                    value={subCatSearch}
                    onChange={(e) => setSubCatSearch(e.target.value)}
                    aria-label="Search sub category"
                    autoFocus
                  />

                  <div className={styles.bulkActions}>
                    <button
                      type="button"
                      className={styles.bulkBtn}
                      onClick={handleSelectAll}
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      className={styles.bulkBtn}
                      onClick={handleDeselectAll}
                    >
                      Deselect All
                    </button>
                  </div>

                  <div className={styles.optionsList}>
                    {filteredSubCategories.length === 0 ? (
                      <div className={styles.noOption}>No options found</div>
                    ) : (
                      filteredSubCategories.map((item) => {
                        const isSelected = selectedSubCategories.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            className={`${styles.optionItem} ${
                              isSelected ? styles.optionItemActive : ""
                            }`}
                            onClick={() => toggleSubCategory(item)}
                          >
                            {item}
                          </button>
                        );
                      })
                    )}
                  </div>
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

          <div className={styles.spacer} />

          <button
            type="button"
            className={styles.addBtn}
            onClick={handleAddVaccine}
          >
            <span aria-hidden="true">+</span>
            <span>Add Vaccine</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Vaccine ID</th>
                <th scope="col">Farm Reg.</th>
                <th scope="col">Vaccine</th>
                <th scope="col">Vaccinated Date</th>
                <th scope="col">Animal Type</th>
                <th scope="col">No Of Animal Vaccinated</th>
                <th scope="col">No Of Doses Used</th>
                <th scope="col">Vaccinated By</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}