"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./AIProcessView.module.css";

const STATUS_OPTIONS = [
  "1st AI Conducted",
  "2nd AI Conducted",
  "3rd AI Conducted",
  "AI Succeded",
  "PD-Success",
  "Treatment Started",
  "Calving-Success",
];

export default function AIProcessViewPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [statusSearch, setStatusSearch] = useState("");

  const statusDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        statusDropdownRef.current &&
        !statusDropdownRef.current.contains(e.target)
      ) {
        setIsStatusOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredStatuses = STATUS_OPTIONS.filter((item) =>
    item.toLowerCase().includes(statusSearch.trim().toLowerCase())
  );

  const toggleStatus = (status) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((item) => item !== status)
        : [...prev, status]
    );
  };

  const handleSelectAll = () => {
    setSelectedStatuses(filteredStatuses);
  };

  const handleDeselectAll = () => {
    setSelectedStatuses([]);
  };

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddAI = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.card} aria-labelledby="ai-process-view-title">
        <h1 id="ai-process-view-title" className={styles.heading}>
          AI Process View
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

          <div className={styles.fieldGroup} ref={statusDropdownRef}>
            <label htmlFor="status-dropdown-btn" className={styles.label}>
              Status
            </label>

            <div className={styles.statusDropdownWrapper}>
              <button
                id="status-dropdown-btn"
                type="button"
                className={styles.statusTrigger}
                onClick={() => setIsStatusOpen((prev) => !prev)}
                aria-expanded={isStatusOpen}
              >
                {selectedStatuses.length === 0 ? (
                  <span className={styles.placeholderText}>
                    choose one of the following
                  </span>
                ) : (
                  <span className={styles.selectedText}>
                    {selectedStatuses.join(", ")}
                  </span>
                )}

                <span className={styles.chevron} aria-hidden="true">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              {isStatusOpen && (
                <div className={styles.dropdownMenu} role="listbox">
                  <input
                    type="text"
                    className={styles.searchInput}
                    value={statusSearch}
                    onChange={(e) => setStatusSearch(e.target.value)}
                    aria-label="Search status"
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
                    {filteredStatuses.length === 0 ? (
                      <div className={styles.noOption}>No matching status</div>
                    ) : (
                      filteredStatuses.map((status) => {
                        const isSelected = selectedStatuses.includes(status);
                        return (
                          <button
                            key={status}
                            type="button"
                            className={`${styles.optionItem} ${
                              isSelected ? styles.optionItemActive : ""
                            }`}
                            onClick={() => toggleStatus(status)}
                          >
                            {status}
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

          <div className={styles.spacer} aria-hidden="true" />

          <button
            type="button"
            className={styles.addBtn}
            onClick={handleAddAI}
          >
            <span aria-hidden="true">+</span>
            <span>Add AI</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">AI Id</th>
                <th scope="col">Animal Reg.</th>
                <th scope="col">Type</th>
                <th scope="col">VS Office</th>
                <th scope="col">Farm Reg.</th>
                <th scope="col">Action date</th>
                <th scope="col">Completed Action</th>
                <th scope="col">Next Date</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}