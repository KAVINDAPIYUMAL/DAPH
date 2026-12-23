"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./payment-report.module.css";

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

const VOTES_BY_ACCOUNT_TYPE = {
  "CAPEX BUDGET": [
    "2001-2 REPAIR OF OFFICIAL QUARTERS",
    "2001-3 REPAIR OF OFFICIAL QUARTERS",
    "2001-4 RENOVATION OF THE PROVINCIAL DIRECTOR'S OFFICE",
    "2003-1 VEHICLE",
    "2101-1 VEHICLE",
    "2102-1 FURNITURE AND OFFICE EQUIPMENT",
    "2102-2 FURNITURE AND OFFICE EQUIPMENT",
    "2103-1 MACHINERY AND MACHINERY",
    "2104-1 CONSTRUCTION OF VETERINARY OFFICES",
    "2104-2 PROVINCIAL DEVELOPMENT ACTIVITIES",
    "2109-1 INSTALLING A DATA MANAGEMENT SYSTEM",
    "2202-1 DEVELOPMENT OF ANIMAL PRODUCTION",
    "2202-2 PROJECT TO ADAPT THE AGRICULTURAL COMMUNITY TO THE ADVERSE EFFECTS OF CLIMATE CHANGE",
  ],
  "OPEX BUDGET": [
    "1001-1 SALARIES AND WAGES",
    "1002-1 OVERTIME AND HOLIDAY PAYMENTS",
    "1003-1 OTHER ALLOWANCES",
    "1101-1 TRAVELLING - DOMESTIC",
  ],
  "DEPOSIT PAYMENT - GUARANTEED DEPOSIT": ["53455345345"],
  "DEPOSIT PAYMENT - TENDER DEPOSIT": ["TENDER_DEP_01", "TENDER_DEP_02"],
  "DEPOSIT PAYMENT - OTHER": ["DEP_OTHER_01"],
  "COMMERCIAL ADVANCE PAYMENT": ["62202"],
  "PUBLIC ADVANCE B PAYMENT": ["62201 PUBLIC ADVANCE B PAYMENT"],
  "TEMPORARY PAYMENT": ["SUB001 SLP MYTEST"],
};

const ALL_VOTES = Array.from(
  new Set(Object.values(VOTES_BY_ACCOUNT_TYPE).flat())
);

const ACCOUNT_CATEGORIES = ["N/A"];

const COLUMNS = [
  { key: "requestedTime", label: "REQUESTED TIME" },
  { key: "accountCategory", label: "ACCOUNT CATEGORY" },
  { key: "claimRequestAmount", label: "CLAIM REQUEST AMOUNT" },
  { key: "payeeName", label: "PAYEE NAME" },
  { key: "requestedBy", label: "REQUESTED BY" },
  { key: "chequeNumber", label: "CHEQUE NUMBER" },
  { key: "voucherNumber", label: "VOUCHER NUMBER" },
];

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

function SearchableDropdown({
  value,
  options,
  placeholder = "Nothing Selected",
  onSelect,
  showSelectActions = false,
  selectedValues = [],
  onToggleMulti,
  onSelectAll,
  onDeselectAll,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setQuery("");
      return next;
    });
  };

  const displayLabel = showSelectActions
    ? selectedValues.length > 0
      ? selectedValues.join(", ")
      : placeholder
    : value || placeholder;

  const hasValue = showSelectActions
    ? selectedValues.length > 0
    : Boolean(value);

  return (
    <div className={styles.pickerBox} ref={wrapRef}>
      <button
        type="button"
        className={`${styles.selectBtn} ${isOpen ? styles.selectBtnOpen : ""}`}
        onClick={handleToggle}
        title={displayLabel}
      >
        <span className={hasValue ? styles.valueText : styles.placeholderText}>
          {displayLabel}
        </span>
        <span className={styles.caret} aria-hidden="true">
          ▼
        </span>
      </button>

      {isOpen && (
        <div className={styles.dropdownMenu}>
          <div className={styles.searchWrap}>
            <input
              type="text"
              className={styles.dropdownSearchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              aria-label="Search options"
            />
          </div>

          {showSelectActions && (
            <div className={styles.bulkActionBar}>
              <button
                type="button"
                className={styles.bulkActionBtn}
                onClick={() => {
                  if (typeof onSelectAll === "function") onSelectAll();
                }}
              >
                Select All
              </button>
              <button
                type="button"
                className={styles.bulkActionBtn}
                onClick={() => {
                  if (typeof onDeselectAll === "function") onDeselectAll();
                }}
              >
                Deselect All
              </button>
            </div>
          )}

          <ul className={styles.optionsList} role="listbox">
            {filtered.length === 0 ? (
              <li className={styles.emptyOption}>No matches found</li>
            ) : (
              filtered.map((opt) => {
                const isSelected = showSelectActions
                  ? selectedValues.includes(opt)
                  : value === opt;
                return (
                  <li
                    key={opt}
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.optionItem} ${
                      isSelected && !showSelectActions
                        ? styles.optionSelected
                        : ""
                    }`}
                    onClick={() => {
                      if (showSelectActions && typeof onToggleMulti === "function") {
                        onToggleMulti(opt);
                      } else {
                        onSelect(opt);
                        setIsOpen(false);
                      }
                    }}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <span className={styles.checkMark} aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function PaymentReportPage() {
  const [rows, setRows] = useState([]);
  const [startDate, setStartDate] = useState("2026/12/10");
  const [endDate, setEndDate] = useState("2026/12/17");
  const [accountType, setAccountType] = useState("");
  const [voteNumber, setVoteNumber] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [errorModal, setErrorModal] = useState(null);

  const voteOptions = useMemo(() => {
    if (!accountType) return ALL_VOTES;
    return VOTES_BY_ACCOUNT_TYPE[accountType] || [];
  }, [accountType]);

  const handleAccountTypeChange = (selected) => {
    setAccountType(selected);
    setVoteNumber("");
    setCurrentPage(1);
  };

  const handleToggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleViewClick = () => {
    if (selectedCategories.length === 0) {
      setErrorModal({
        title: "Error",
        message: "Please select Account Category",
      });
      return;
    }

    setRows([]);
    setCurrentPage(1);
  };

  const handleExportExcel = () => {
    const headers = COLUMNS.map((c) => c.label).join("\t");
    const bodyLines = filteredRows.map((r) =>
      COLUMNS.map((c) => String(r[c.key] ?? "")).join("\t")
    );
    const content = [headers, ...bodyLines].join("\n");
    const blob = new Blob([content], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Payment Data Report 1-12-2026.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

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
    const searched = !q
      ? rows
      : rows.filter((r) =>
          COLUMNS.some((col) =>
            String(r[col.key] ?? "").toLowerCase().includes(q)
          )
        );

    if (!sortConfig.key) return searched;

    return [...searched].sort((a, b) => {
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [rows, searchQuery, sortConfig]);

  const totalEntries = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredRows.slice(startIdx, startIdx + pageSize);

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Payment Report</h1>

        <div className={styles.filterGridTop}>
          <div className={styles.fieldCol}>
            <label htmlFor="reportStartDate" className={styles.label}>
              Start Date
            </label>
            <input
              id="reportStartDate"
              type="text"
              className={styles.dateInput}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className={styles.fieldCol}>
            <label htmlFor="reportEndDate" className={styles.label}>
              End Date
            </label>
            <input
              id="reportEndDate"
              type="text"
              className={styles.dateInput}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className={styles.fieldCol}>
            <label className={styles.label}>Account Types</label>
            <SearchableDropdown
              value={accountType}
              options={ACCOUNT_TYPES}
              placeholder="Nothing Selected"
              onSelect={handleAccountTypeChange}
            />
          </div>

          <div className={styles.fieldCol}>
            <label className={styles.label}>Vote Number</label>
            <SearchableDropdown
              value={voteNumber}
              options={voteOptions}
              placeholder="Nothing Selected"
              onSelect={setVoteNumber}
            />
          </div>
        </div>

        <div className={styles.filterGridBottom}>
          <div className={styles.fieldCol}>
            <label className={styles.label}>Account Category</label>
            <SearchableDropdown
              value=""
              options={ACCOUNT_CATEGORIES}
              placeholder="Nothing Selected"
              showSelectActions
              selectedValues={selectedCategories}
              onToggleMulti={handleToggleCategory}
              onSelectAll={() => setSelectedCategories([...ACCOUNT_CATEGORIES])}
              onDeselectAll={() => setSelectedCategories([])}
            />
          </div>

          <div className={styles.viewBtnCol}>
            <button
              type="button"
              className={styles.viewBtn}
              onClick={handleViewClick}
            >
              View
            </button>
          </div>
        </div>

        <div className={styles.topDividerLine} />

        <div className={styles.toolbarRow}>
          <button
            type="button"
            className={styles.excelBtn}
            onClick={handleExportExcel}
          >
            Excel
          </button>

          <div className={styles.searchGroup}>
            <label htmlFor="paymentReportSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="paymentReportSearch"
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
                  <td colSpan={COLUMNS.length} className={styles.emptyTd}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, index) => (
                  <tr key={row.id ?? index} className={styles.dataTr}>
                    <td className={styles.td}>{row.requestedTime}</td>
                    <td className={styles.td}>{row.accountCategory}</td>
                    <td className={styles.td}>{row.claimRequestAmount}</td>
                    <td className={styles.td}>{row.payeeName}</td>
                    <td className={styles.td}>{row.requestedBy}</td>
                    <td className={styles.td}>{row.chequeNumber}</td>
                    <td className={styles.td}>{row.voucherNumber}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.paginationBar}>
          <p className={styles.infoText}>
            {totalEntries === 0
              ? "Showing 0 to 0 of 0 entries"
              : `Showing ${startIdx + 1} to ${Math.min(
                  startIdx + pageSize,
                  totalEntries
                )} of ${totalEntries} entries`}
          </p>

          <div className={styles.paginationControls}>
            <button
              type="button"
              className={styles.navTextBtn}
              disabled={totalEntries === 0 || safePage <= 1}
              onClick={() => setCurrentPage((p) => (p > 1 ? p - 1 : 1))}
            >
              Previous
            </button>

            {totalEntries > 0 && (
              <button
                type="button"
                className={styles.activePageBtn}
                onClick={() => setCurrentPage(safePage)}
              >
                {safePage}
              </button>
            )}

            <button
              type="button"
              className={styles.navTextBtn}
              disabled={totalEntries === 0 || safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => (p < totalPages ? p + 1 : totalPages))
              }
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Maroon Error Modal */}
      {errorModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="paymentReportErrorTitle"
        >
          <div className={styles.alertModalBox}>
            <div className={styles.errorIconRing} aria-hidden="true">
              ✕
            </div>
            <h2 id="paymentReportErrorTitle" className={styles.alertTitle}>
              {errorModal.title}
            </h2>
            <p className={styles.alertMessage}>{errorModal.message}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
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