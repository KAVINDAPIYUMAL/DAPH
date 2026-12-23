"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./cash-allocation.module.css";

const ACCOUNT_TYPES = [
  "CAPEX BUDGET",
  "OPEX BUDGET",
  "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
  "DEPOSIT PAYMENT - TENDER DEPOSIT",
  "DEPOSIT PAYMENT - OTHER",
  "COMMERCIAL ADVANCE PAYMENT",
  "PUBLIC ADVANCE B PAYMENT",
  "TEMPORARY PAYMENT",
];

const PAGE_SIZES = [10, 25, 50, 100];

const COLUMNS = [
  { key: "paidBy", label: "Paid By", sortable: true },
  { key: "allocationType", label: "Allocation Type", sortable: true },
  { key: "receiptNumber", label: "Receipt Number", sortable: true },
  { key: "depositAmount", label: "Deposit Amount", sortable: true },
  { key: "description", label: "Description", sortable: true },
  { key: "allocationStartDate", label: "Allocation Start Date", sortable: true },
  { key: "allocationEndDate", label: "Allocation End Date", sortable: true },
  { key: "actions", label: "Actions", sortable: true },
];

const INITIAL_ALLOCATIONS = [];

function SortTriangles({ direction, isActive }) {
  return (
    <span className={styles.sortArrowsStack} aria-hidden="true">
      <span
        className={`${styles.triUp} ${
          isActive && direction === "asc" ? styles.triActive : styles.triMuted
        }`}
      >
        ▲
      </span>
      <span
        className={`${styles.triDown} ${
          isActive && direction === "desc" ? styles.triActive : styles.triMuted
        }`}
      >
        ▼
      </span>
    </span>
  );
}

export default function CashAllocationPage() {
  const [accountType, setAccountType] = useState("");
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const [pageSize, setPageSize] = useState(10);
  const [isPageSizeOpen, setIsPageSizeOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [allocations] = useState(INITIAL_ALLOCATIONS);
  const [errorModal, setErrorModal] = useState(null);

  const accountRef = useRef(null);
  const pageSizeRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountOpen(false);
      }
      if (pageSizeRef.current && !pageSizeRef.current.contains(event.target)) {
        setIsPageSizeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = !q
      ? allocations
      : allocations.filter((row) =>
          Object.values(row).some((val) =>
            String(val ?? "").toLowerCase().includes(q)
          )
        );

    if (!sortConfig.key) return base;

    return [...base].sort((a, b) => {
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [allocations, searchQuery, sortConfig]);

  const totalEntries = filteredRows.length;
  const totalPages = totalEntries === 0 ? 1 : Math.ceil(totalEntries / pageSize);
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredRows.slice(startIdx, startIdx + pageSize);

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : totalPages));
  };

  const handleAddNewCash = () => {
    if (!accountType) {
      setErrorModal({
        title: "Required.",
        message: "Please select an Account Type",
      });
      return;
    }

    setErrorModal({
      title: "Info",
      message: `Selected Account Type: ${accountType}`,
    });
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <div className={styles.headerRow}>
          <h1 className={styles.pageTitle}>Cash Allocation</h1>

          <button
            type="button"
            className={styles.addNewCashBtn}
            onClick={handleAddNewCash}
          >
            <span className={styles.plusSign} aria-hidden="true">
              +
            </span>
            <span>Add New Cash</span>
          </button>
        </div>

        <div className={styles.accountTypeGroup} ref={accountRef}>
          <label htmlFor="cashAccountTypeBtn" className={styles.label}>
            Account Type
          </label>

          <div className={styles.pickerBox}>
            <button
              id="cashAccountTypeBtn"
              type="button"
              className={`${styles.accountSelectBtn} ${
                isAccountOpen ? styles.accountSelectOpen : ""
              }`}
              onClick={() => setIsAccountOpen((prev) => !prev)}
            >
              <span
                className={
                  accountType ? styles.selectedText : styles.placeholderText
                }
              >
                {accountType || "Nothing Selected"}
              </span>
              <span className={styles.caret} aria-hidden="true">
                ▼
              </span>
            </button>

            {isAccountOpen && (
              <ul className={styles.accountMenu} role="listbox">
                {ACCOUNT_TYPES.map((item) => {
                  const isSelected = accountType === item;
                  return (
                    <li
                      key={item}
                      role="option"
                      aria-selected={isSelected}
                      className={`${styles.accountOption} ${
                        isSelected ? styles.accountOptionActive : ""
                      }`}
                      onClick={() => {
                        setAccountType(item);
                        setIsAccountOpen(false);
                      }}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className={styles.tableToolbar}>
          <div className={styles.entriesWrap} ref={pageSizeRef}>
            <span className={styles.entriesLabel}>Show</span>

            <div className={styles.pageSizeBox}>
              <button
                type="button"
                className={styles.pageSizeBtn}
                onClick={() => setIsPageSizeOpen((prev) => !prev)}
                aria-label="Entries per page"
              >
                <span>{pageSize}</span>
                <SortTriangles direction="asc" isActive={isPageSizeOpen} />
              </button>

              {isPageSizeOpen && (
                <ul className={styles.pageSizeMenu} role="listbox">
                  {PAGE_SIZES.map((size) => {
                    const active = pageSize === size;
                    return (
                      <li
                        key={size}
                        role="option"
                        aria-selected={active}
                        className={`${styles.pageSizeItem} ${
                          active ? styles.pageSizeItemActive : ""
                        }`}
                        onClick={() => {
                          setPageSize(size);
                          setCurrentPage(1);
                          setIsPageSizeOpen(false);
                        }}
                      >
                        {size}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <span className={styles.entriesLabel}>entries</span>
          </div>

          <div className={styles.searchWrap}>
            <label htmlFor="cashTableSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="cashTableSearch"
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

        <div className={styles.tableWrapper}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                {COLUMNS.map((col) => {
                  const isSorted = sortConfig.key === col.key;

                  return (
                    <th key={col.key} className={styles.th}>
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => handleSort(col.key)}
                      >
                        <span>{col.label}</span>
                        <SortTriangles
                          direction={sortConfig.direction}
                          isActive={isSorted}
                        />
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} className={styles.emptyRowTd}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, idx) => (
                  <tr key={row.id ?? idx}>
                    <td>{row.paidBy}</td>
                    <td>{row.allocationType}</td>
                    <td>{row.receiptNumber}</td>
                    <td>{row.depositAmount}</td>
                    <td>{row.description}</td>
                    <td>{row.allocationStartDate}</td>
                    <td>{row.allocationEndDate}</td>
                    <td>{row.actions}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.paginationBar}>
          <p className={styles.infoText}>
            Showing {totalEntries === 0 ? 0 : startIdx + 1} to{" "}
            {Math.min(startIdx + pageSize, totalEntries)} of {totalEntries}{" "}
            entries
          </p>

          <div className={styles.navButtonsGroup}>
            <button
              type="button"
              className={styles.pageNavBtn}
              onClick={handlePrevPage}
            >
              Previous
            </button>
            <button
              type="button"
              className={styles.pageNavBtn}
              onClick={handleNextPage}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <footer className={styles.pageFooter}>
        Powered by Sri Lanka Telecom
      </footer>

      {errorModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cashModalTitle"
        >
          <div className={styles.modalBox}>
            <div className={styles.errorIconRing} aria-hidden="true">
              ✕
            </div>
            <h2 id="cashModalTitle" className={styles.modalTitle}>
              {errorModal.title}
            </h2>
            <p className={styles.modalMessage}>{errorModal.message}</p>
            <button
              type="button"
              className={styles.okBtn}
              onClick={() => setErrorModal(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}