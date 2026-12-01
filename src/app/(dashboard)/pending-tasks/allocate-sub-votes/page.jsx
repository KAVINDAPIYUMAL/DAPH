"use client";

import React, { useMemo, useState } from "react";
import styles from "./allocate-sub-votes.module.css";

const REQUEST_REFERENCES = [
  // UI-only placeholder options; replace or keep empty as needed
];

const INITIAL_ROWS = [];

const COLUMNS = [
  { key: "accountType", label: "Account Type" },
  { key: "accountCategory", label: "Account Category" },
  { key: "vote", label: "Vote" },
  { key: "amount", label: "Amount" },
];

export default function AllocateSubVotesPage() {
  const [selectedRequestRef, setSelectedRequestRef] = useState("");
  const [rows] = useState(INITIAL_ROWS);
  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [alertMessage, setAlertMessage] = useState("");

  const handleAddNewVote = () => {
    if (!selectedRequestRef) {
      setAlertMessage("Please Select Request Reference");
      return;
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredAndSortedRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = rows.filter((row) => {
      if (!query) return true;
      return (
        String(row.accountType ?? "").toLowerCase().includes(query) ||
        String(row.accountCategory ?? "").toLowerCase().includes(query) ||
        String(row.vote ?? "").toLowerCase().includes(query) ||
        String(row.amount ?? "").toLowerCase().includes(query)
      );
    });

    if (!sortConfig.key) return filtered;

    return [...filtered].sort((a, b) => {
      const aVal = a[sortConfig.key] ?? "";
      const bVal = b[sortConfig.key] ?? "";

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      return sortConfig.direction === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [rows, searchQuery, sortConfig]);

  const totalEntries = filteredAndSortedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedRows = filteredAndSortedRows.slice(
    startIndex,
    startIndex + pageSize
  );

  const showingFrom = totalEntries === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + pageSize, totalEntries);

  return (
    <div className={styles.pageWrapper}>
      {/* Top Filter & Action Card */}
      <section className={styles.mainCard}>
        <div className={styles.topSection}>
          <h1 className={styles.pageTitle}>Allocate Sub Votes</h1>

          <div className={styles.topControlsRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="requestReference" className={styles.label}>
                Request Reference
              </label>

              <select
                id="requestReference"
                className={styles.selectInput}
                value={selectedRequestRef}
                onChange={(e) => {
                  setSelectedRequestRef(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">Nothing Selected</option>
                {REQUEST_REFERENCES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className={styles.gridIconBtn}
                aria-label="Reference details"
                title="Reference details"
              >
                <span className={styles.gridIcon} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            </div>

            <button
              type="button"
              className={styles.addBtn}
              onClick={handleAddNewVote}
            >
              <span className={styles.plusSign}>+</span>
              <span>Add New Vote</span>
            </button>
          </div>
        </div>
      </section>

      {/* Data Table Card */}
      <section className={styles.tableSection}>
        <div className={styles.tableToolbar}>
          <div className={styles.entriesControl}>
            <span>Show</span>
            <select
              aria-label="Show entries"
              className={styles.entriesSelect}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>entries</span>
          </div>

          <div className={styles.searchControl}>
            <label htmlFor="subVotesSearch">Search:</label>
            <input
              id="subVotesSearch"
              type="text"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {COLUMNS.map((col) => {
                  const isSorted = sortConfig.key === col.key;
                  return (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className={styles.th}
                    >
                      <div className={styles.thInner}>
                        <span>{col.label}</span>
                        <span className={styles.sortArrows} aria-hidden="true">
                          <span
                            className={
                              isSorted && sortConfig.direction === "asc"
                                ? styles.activeArrow
                                : ""
                            }
                          >
                            ▲
                          </span>
                          <span
                            className={
                              isSorted && sortConfig.direction === "desc"
                                ? styles.activeArrow
                                : ""
                            }
                          >
                            ▼
                          </span>
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} className={styles.emptyCell}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row, idx) => (
                  <tr key={row.id ?? idx}>
                    <td>{row.accountType}</td>
                    <td>{row.accountCategory}</td>
                    <td>{row.vote}</td>
                    <td>{row.amount}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.tableFooter}>
          <div className={styles.infoText}>
            Showing {showingFrom} to {showingTo} of {totalEntries} entries
          </div>

          <div className={styles.pagination}>
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage >= totalPages || totalEntries === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Required Selection Alert Modal */}
      {alertMessage && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="requiredModalTitle"
        >
          <div className={styles.modalBox}>
            <div className={styles.errorIconCircle} aria-hidden="true">
              ✕
            </div>
            <h2 id="requiredModalTitle" className={styles.modalTitle}>
              Required.
            </h2>
            <p className={styles.modalText}>{alertMessage}</p>
            <button
              type="button"
              className={styles.okBtn}
              onClick={() => setAlertMessage("")}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}