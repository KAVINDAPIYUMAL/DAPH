"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./allocations-list.module.css";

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

const SUB_VOTE_OPTIONS = [
  "2001-1 VETERINARY OFFICE RENOVATION",
  "2001-2 REPAIR OF OFFICIAL QUARTERS",
  "2001-3 REPAIR OF OFFICIAL QUARTERS",
  "2001-4 RENOVATION OF THE PROVINCIAL DIRECTOR'S OFFICE",
  "1001-1 SALARIES AND WAGES",
  "1002-1 OVERTIME AND HOLIDAY PAYMENTS",
  "1003-1 OTHER ALLOWANCES",
  "1101-1 TRAVELLING - DOMESTIC",
];

const INITIAL_ALLOCATIONS = [
  {
    id: 1,
    accountType: "CAPEX BUDGET",
    subVote: "2001-2",
    subVoteName: "REPAIR OF OFFICIAL QUARTERS",
    sourceType: "PROVINCIAL COUNCIL DEVELOPMENT GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "2000000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2022 12:00:00 AM",
    allocationEndDate: "12/31/2022 12:00:00 AM",
    history: [
      {
        id: "h1",
        status: "expired",
        created: "8/5/2021 11:55:43 AM",
        createdBy: "901920664V",
        allocationType: "PROVISIANS",
        allocationAmount: "3500000",
        cashBookType: "CASH",
        allocationStartDate: "1/1/2021 12:00:00 AM",
        allocationEndDate: "12/31/2021 12:00:00 AM",
        terminated: "11/16/2022 7:38:54 PM",
        terminatedBy: "901920664V",
      },
      {
        id: "h2",
        status: "active",
        created: "11/16/2022 7:38:54 PM",
        createdBy: "901920664V",
        allocationType: "PROVISIANS",
        allocationAmount: "2000000",
        cashBookType: "CASH",
        allocationStartDate: "1/1/2022 12:00:00 AM",
        allocationEndDate: "12/31/2022 12:00:00 AM",
        terminated: "",
        terminatedBy: "",
      },
    ],
  },
  {
    id: 2,
    accountType: "OPEX BUDGET",
    subVote: "1002-1",
    subVoteName: "OVERTIME AND HOLIDAY PAYMENTS",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "5500000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [
      {
        id: "h3",
        status: "active",
        created: "1/1/2021 12:00:00 AM",
        createdBy: "901920664V",
        allocationType: "PROVISIANS",
        allocationAmount: "5500000",
        cashBookType: "CASH",
        allocationStartDate: "1/1/2021 12:00:00 AM",
        allocationEndDate: "12/31/2021 12:00:00 AM",
        terminated: "",
        terminatedBy: "",
      },
    ],
  },
  {
    id: 3,
    accountType: "OPEX BUDGET",
    subVote: "1001-1",
    subVoteName: "SALARIES AND WAGES",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "122441000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 4,
    accountType: "OPEX BUDGET",
    subVote: "1003-1",
    subVoteName: "OTHER ALLOWANCES",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "29448000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 5,
    accountType: "OPEX BUDGET",
    subVote: "1101-1",
    subVoteName: "TRAVELLING - DOMESTIC",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "9002000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 6,
    accountType: "OPEX BUDGET",
    subVote: "1201-1",
    subVoteName: "STATIONARY AND OFFICE REQUISITES",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "1900000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 7,
    accountType: "OPEX BUDGET",
    subVote: "1202-1",
    subVoteName: "FUEL AND LUBRICANTS (INCLUDING FUEL ALLOWANCES)",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "4000000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 8,
    accountType: "OPEX BUDGET",
    subVote: "1203-1",
    subVoteName: "DIETS AND UNIFORMS",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "500000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 9,
    accountType: "OPEX BUDGET",
    subVote: "1205-1",
    subVoteName: "NEWS SETTINGS",
    sourceType: "PROVISIANS",
    allocationType: "PROVISIANS",
    allocationAmount: "15000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 10,
    accountType: "OPEX BUDGET",
    subVote: "1301-1",
    subVoteName: "VEHICLES",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "3233000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
  {
    id: 11,
    accountType: "OPEX BUDGET",
    subVote: "1302-1",
    subVoteName: "PLANT,MACHINERY AND EQUIPMENT",
    sourceType: "COLLECTIVE GRANTS",
    allocationType: "PROVISIANS",
    allocationAmount: "3000000",
    cashBookType: "CASH",
    allocationStartDate: "1/1/2021 12:00:00 AM",
    allocationEndDate: "12/31/2021 12:00:00 AM",
    history: [],
  },
];

const COLUMNS = [
  { key: "subVote", label: "Sub Vote" },
  { key: "subVoteName", label: "Sub Vote Name" },
  { key: "sourceType", label: "Source Type" },
  { key: "allocationType", label: "Allocation Type" },
  { key: "allocationAmount", label: "Allocation Amount" },
  { key: "cashBookType", label: "Cash Book Type" },
  { key: "allocationStartDate", label: "Allocation Start Date" },
  { key: "allocationEndDate", label: "Allocation End Date" },
];

const EMPTY_ADD_FORM = {
  subVote: "",
  sourceType: "",
  allocationType: "PROVISIANS",
  allocationAmount: "",
  cashBookType: "CASH",
  allocationStartDate: "2026/01/01",
  allocationEndDate: "2026/12/31",
};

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

  return (
    <div className={styles.pickerBox} ref={wrapRef}>
      <button
        type="button"
        className={`${styles.selectBtn} ${isOpen ? styles.selectBtnOpen : ""}`}
        onClick={handleToggle}
        title={value || placeholder}
      >
        <span className={value ? styles.valueText : styles.placeholderText}>
          {value || placeholder}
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

          <ul className={styles.optionsList} role="listbox">
            {filtered.length === 0 ? (
              <li className={styles.emptyOption}>No matches found</li>
            ) : (
              filtered.map((opt) => {
                const isSelected = value === opt;
                return (
                  <li
                    key={opt}
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.optionItem} ${
                      isSelected ? styles.optionSelected : ""
                    }`}
                    onClick={() => {
                      onSelect(opt);
                      setIsOpen(false);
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

export default function AllocationsListPage() {
  const [allocations, setAllocations] = useState(INITIAL_ALLOCATIONS);
  const [accountType, setAccountType] = useState("");

  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addForm, setAddForm] = useState(EMPTY_ADD_FORM);

  const [historyRow, setHistoryRow] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [updateTarget, setUpdateTarget] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    subVote: "",
    sourceType: "",
    allocationType: "PROVISIANS",
    cashBookType: "CASH",
    addingAllocationAmount: "",
    allocationStartDate: "2026/01/01",
    allocationEndDate: "2026/12/31",
  });

  const [alertModal, setAlertModal] = useState(null);

  const handleAccountTypeChange = (selected) => {
    setAccountType(selected);
    setCurrentPage(1);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredAllocations = useMemo(() => {
    const byType = !accountType
      ? []
      : allocations.filter((a) => a.accountType === accountType);

    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? byType
      : byType.filter(
          (a) =>
            String(a.subVote).toLowerCase().includes(q) ||
            String(a.subVoteName).toLowerCase().includes(q) ||
            String(a.sourceType).toLowerCase().includes(q) ||
            String(a.allocationType).toLowerCase().includes(q) ||
            String(a.allocationAmount).toLowerCase().includes(q) ||
            String(a.cashBookType).toLowerCase().includes(q) ||
            String(a.allocationStartDate).toLowerCase().includes(q) ||
            String(a.allocationEndDate).toLowerCase().includes(q)
        );

    if (!sortConfig.key) return searched;

    return [...searched].sort((a, b) => {
      if (sortConfig.key === "allocationAmount") {
        const diff = Number(a.allocationAmount) - Number(b.allocationAmount);
        return sortConfig.direction === "asc" ? diff : -diff;
      }
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [allocations, accountType, searchQuery, sortConfig]);

  const totalEntries = filteredAllocations.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredAllocations.slice(startIdx, startIdx + pageSize);

  const handleOpenAddModal = () => {
    setAddForm(EMPTY_ADD_FORM);
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();

    if (!addForm.subVote.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please select a Sub Vote",
      });
      return;
    }

    const parts = addForm.subVote.trim().split(/\s+/);
    const subVoteCode = parts[0] || addForm.subVote.trim();
    const subVoteLabel =
      parts.length > 1 ? parts.slice(1).join(" ") : subVoteCode;
    const targetAccountType = accountType || "CAPEX BUDGET";

    const nextId =
      allocations.length > 0
        ? Math.max(...allocations.map((a) => Number(a.id) || 0)) + 1
        : 1;

    setAllocations((prev) => [
      ...prev,
      {
        id: nextId,
        accountType: targetAccountType,
        subVote: subVoteCode,
        subVoteName: subVoteLabel,
        sourceType:
          addForm.sourceType.trim() ||
          "PROVINCIAL COUNCIL DEVELOPMENT GRANTS",
        allocationType: addForm.allocationType.trim() || "PROVISIANS",
        allocationAmount: String(addForm.allocationAmount || "0").trim(),
        cashBookType: addForm.cashBookType.trim() || "CASH",
        allocationStartDate:
          addForm.allocationStartDate.trim() || "1/1/2026 12:00:00 AM",
        allocationEndDate:
          addForm.allocationEndDate.trim() || "12/31/2026 12:00:00 AM",
        history: [],
      },
    ]);

    setAccountType(targetAccountType);
    setIsAddModalOpen(false);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data Updated successfully",
    });
  };

  const handleOpenHistory = (row) => {
    setHistoryRow(row);
  };

  const handleOpenDelete = (row) => {
    setDeleteTarget(row);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;
    setAllocations((prev) => prev.filter((item) => item.id !== targetId));
    setDeleteTarget(null);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data Updated successfully",
    });
  };

  const handleOpenUpdateModal = (row) => {
    setUpdateTarget(row);
    setUpdateForm({
      subVote: row.subVote || "",
      sourceType: row.sourceType || "COLLECTIVE GRANTS",
      allocationType: row.allocationType || "PROVISIANS",
      cashBookType: row.cashBookType || "CASH",
      addingAllocationAmount: row.allocationAmount || "",
      allocationStartDate: "2026/01/01",
      allocationEndDate: "2026/12/31",
    });
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    if (!updateTarget) return;

    const targetId = updateTarget.id;
    setAllocations((prev) =>
      prev.map((item) =>
        item.id === targetId
          ? {
              ...item,
              subVote: updateForm.subVote.trim() || item.subVote,
              sourceType: updateForm.sourceType.trim() || item.sourceType,
              allocationType:
                updateForm.allocationType.trim() || item.allocationType,
              cashBookType: updateForm.cashBookType.trim() || item.cashBookType,
              allocationAmount:
                String(updateForm.addingAllocationAmount).trim() ||
                item.allocationAmount,
              allocationStartDate:
                updateForm.allocationStartDate.trim() ||
                item.allocationStartDate,
              allocationEndDate:
                updateForm.allocationEndDate.trim() || item.allocationEndDate,
            }
          : item
      )
    );

    setUpdateTarget(null);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data Updated successfully",
    });
  };

  const defaultHistoryEntries = useMemo(() => {
    if (!historyRow) return [];
    if (historyRow.history && historyRow.history.length > 0) {
      return historyRow.history;
    }
    return [
      {
        id: `fallback-${historyRow.id}`,
        status: "active",
        created: historyRow.allocationStartDate,
        createdBy: "901920664V",
        allocationType: historyRow.allocationType,
        allocationAmount: historyRow.allocationAmount,
        cashBookType: historyRow.cashBookType,
        allocationStartDate: historyRow.allocationStartDate,
        allocationEndDate: historyRow.allocationEndDate,
        terminated: "",
        terminatedBy: "",
      },
    ];
  }, [historyRow]);

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Allocations List</h1>

        <div className={styles.topFilterBar}>
          <div className={styles.accountTypeCol}>
            <label className={styles.label}>Account Type</label>
            <SearchableDropdown
              value={accountType}
              options={ACCOUNT_TYPES}
              placeholder="Nothing Selected"
              onSelect={handleAccountTypeChange}
            />
          </div>

          <div className={styles.rightActionCol}>
            <button
              type="button"
              className={styles.addAllocationBtn}
              onClick={handleOpenAddModal}
            >
              + Add New Allocation
            </button>
          </div>
        </div>

        <div className={styles.topDividerLine} />

        <div className={styles.toolbarRow}>
          <div className={styles.lengthGroup}>
            <span className={styles.lengthText}>Show</span>
            <select
              aria-label="Show entries"
              className={styles.lengthSelect}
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
            <span className={styles.lengthText}>entries</span>
          </div>

          <div className={styles.searchGroup}>
            <label htmlFor="allocationsSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="allocationsSearch"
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
                <th className={styles.thActionHeader}>
                  <div className={styles.thActionTitle}>Actions</div>
                  <div className={styles.thActionArrows}>
                    <SortTriangles direction="asc" isActive={false} />
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length + 1} className={styles.emptyTd}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.id} className={styles.dataTr}>
                    <td className={styles.td}>{row.subVote}</td>
                    <td className={styles.td}>{row.subVoteName}</td>
                    <td className={styles.td}>{row.sourceType}</td>
                    <td className={styles.td}>{row.allocationType}</td>
                    <td className={styles.td}>{row.allocationAmount}</td>
                    <td className={styles.td}>{row.cashBookType}</td>
                    <td className={styles.td}>{row.allocationStartDate}</td>
                    <td className={styles.td}>{row.allocationEndDate}</td>
                    <td className={styles.tdActions}>
                      <div className={styles.actionBtnGroup}>
                        <button
                          type="button"
                          className={styles.historyIconBtn}
                          aria-label={`History for ${row.subVoteName}`}
                          title="History"
                          onClick={() => handleOpenHistory(row)}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <polyline points="12 7 12 12 15 14" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          className={styles.deleteIconBtn}
                          aria-label={`Delete ${row.subVoteName}`}
                          title="Delete Vote"
                          onClick={() => handleOpenDelete(row)}
                        >
                          <svg
                            width="12"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          className={styles.editIconBtn}
                          aria-label={`Update ${row.subVoteName}`}
                          title="Update Allocations"
                          onClick={() => handleOpenUpdateModal(row)}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                      </div>
                    </td>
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

      {/* Add New Allocations Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addNewAllocTitle"
        >
          <div className={styles.formModalCard}>
            <div className={styles.formModalHeader}>
              <h2 id="addNewAllocTitle" className={styles.formModalTitle}>
                Add New Allocations
              </h2>
              <button
                type="button"
                className={styles.modalCloseX}
                aria-label="Close modal"
                onClick={handleCloseAddModal}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className={styles.formModalBody}>
              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Sub Vote</label>
                <SearchableDropdown
                  value={addForm.subVote}
                  options={SUB_VOTE_OPTIONS}
                  placeholder="Nothing Selected"
                  onSelect={(val) =>
                    setAddForm((prev) => ({ ...prev, subVote: val }))
                  }
                />
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Source Type</label>
                  <select
                    className={styles.modalInput}
                    value={addForm.sourceType}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        sourceType: e.target.value,
                      }))
                    }
                  >
                    <option value="">Nothing Selected</option>
                    <option value="PROVINCIAL COUNCIL DEVELOPMENT GRANTS">
                      PROVINCIAL COUNCIL DEVELOPMENT GRANTS
                    </option>
                    <option value="COLLECTIVE GRANTS">COLLECTIVE GRANTS</option>
                  </select>
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Allocation Type</label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={addForm.allocationType}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        allocationType: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Allocation Amount</label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    placeholder="Allocation Amount"
                    value={addForm.allocationAmount}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        allocationAmount: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Cash Book Type</label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={addForm.cashBookType}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        cashBookType: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>
                    Allocation Start Date
                  </label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={addForm.allocationStartDate}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        allocationStartDate: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>
                    Allocation End Date
                  </label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={addForm.allocationEndDate}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        allocationEndDate: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className={styles.formModalFooterRight}>
                <button type="submit" className={styles.submitRedBtn}>
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* History Modal */}
      {historyRow && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="allocationHistoryTitle"
        >
          <div className={styles.historyModalCard}>
            <div className={styles.formModalHeader}>
              <h2
                id="allocationHistoryTitle"
                className={styles.formModalTitle}
              >
                History
              </h2>
              <button
                type="button"
                className={styles.modalCloseX}
                aria-label="Close modal"
                onClick={() => setHistoryRow(null)}
              >
                ✕
              </button>
            </div>

            <div className={styles.historyModalBody}>
              <table className={styles.historyTable}>
                <thead>
                  <tr>
                    <th>Created</th>
                    <th>Created By</th>
                    <th>Allocation Type</th>
                    <th>Allocation Amount</th>
                    <th>Cash Book Type</th>
                    <th>Allocation Start Date</th>
                    <th>Allocation End Date</th>
                    <th>Terminated</th>
                    <th>Terminated By</th>
                  </tr>
                </thead>
                <tbody>
                  {defaultHistoryEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className={
                        entry.status === "expired"
                          ? styles.historyRowExpired
                          : styles.historyRowActive
                      }
                    >
                      <td>{entry.created}</td>
                      <td>
                        <span className={styles.userLinkText}>
                          {entry.createdBy}
                        </span>
                      </td>
                      <td>{entry.allocationType}</td>
                      <td>{entry.allocationAmount}</td>
                      <td>{entry.cashBookType}</td>
                      <td>{entry.allocationStartDate}</td>
                      <td>{entry.allocationEndDate}</td>
                      <td>{entry.terminated}</td>
                      <td>
                        {entry.terminatedBy ? (
                          <span className={styles.userLinkText}>
                            {entry.terminatedBy}
                          </span>
                        ) : (
                          ""
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Delete Vote Confirmation Modal */}
      {deleteTarget && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="deleteVoteTitle"
        >
          <div className={styles.confirmModalCard}>
            <div className={styles.confirmModalHeader}>
              <h2 id="deleteVoteTitle" className={styles.confirmModalTitle}>
                Delete Vote
              </h2>
              <button
                type="button"
                className={styles.modalCloseX}
                aria-label="Close modal"
                onClick={() => setDeleteTarget(null)}
              >
                ✕
              </button>
            </div>
            <div className={styles.confirmModalBody}>
              Are You Sure You Want To Delete Vote?
            </div>
            <div className={styles.confirmModalFooter}>
              <button
                type="button"
                className={styles.noBtn}
                onClick={() => setDeleteTarget(null)}
              >
                No
              </button>
              <button
                type="button"
                className={styles.yesBtn}
                onClick={handleConfirmDelete}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Allocations Modal */}
      {updateTarget && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="updateAllocationsTitle"
        >
          <div className={styles.formModalCard}>
            <div className={styles.formModalHeader}>
              <h2
                id="updateAllocationsTitle"
                className={styles.formModalTitle}
              >
                Update Allocations
              </h2>
              <button
                type="button"
                className={styles.modalCloseX}
                aria-label="Close modal"
                onClick={() => setUpdateTarget(null)}
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleUpdateSubmit}
              className={styles.formModalBody}
            >
              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Sub Vote</label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={updateForm.subVote}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        subVote: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Source Type</label>
                  <select
                    className={styles.modalInput}
                    value={updateForm.sourceType}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        sourceType: e.target.value,
                      }))
                    }
                  >
                    <option value="COLLECTIVE GRANTS">COLLECTIVE GRANTS</option>
                    <option value="PROVINCIAL COUNCIL DEVELOPMENT GRANTS">
                      PROVINCIAL COUNCIL DEVELOPMENT GRANTS
                    </option>
                  </select>
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Allocation Type</label>
                  <select
                    className={styles.modalInput}
                    value={updateForm.allocationType}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        allocationType: e.target.value,
                      }))
                    }
                  >
                    <option value="PROVISIANS">PROVISIANS</option>
                  </select>
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>Cash Book Type</label>
                  <select
                    className={styles.modalInput}
                    value={updateForm.cashBookType}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        cashBookType: e.target.value,
                      }))
                    }
                  >
                    <option value="CASH">CASH</option>
                  </select>
                </div>
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>
                  Adding Allocation Amount
                </label>
                <input
                  type="text"
                  className={styles.modalInput}
                  value={updateForm.addingAllocationAmount}
                  onChange={(e) =>
                    setUpdateForm((prev) => ({
                      ...prev,
                      addingAllocationAmount: e.target.value,
                    }))
                  }
                />
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>
                    Allocation Start Date
                  </label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={updateForm.allocationStartDate}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        allocationStartDate: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label className={styles.modalLabel}>
                    Allocation End Date
                  </label>
                  <input
                    type="text"
                    className={styles.modalInput}
                    value={updateForm.allocationEndDate}
                    onChange={(e) =>
                      setUpdateForm((prev) => ({
                        ...prev,
                        allocationEndDate: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className={styles.formModalFooterRight}>
                <button type="submit" className={styles.submitRedBtn}>
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Maroon Success / Required Modal */}
      {alertModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="allocAlertTitle"
        >
          <div className={styles.alertModalBox}>
            <div
              className={
                alertModal.type === "error"
                  ? styles.errorIconRing
                  : styles.successIconRing
              }
              aria-hidden="true"
            >
              {alertModal.type === "error" ? "✕" : "✓"}
            </div>
            <h2 id="allocAlertTitle" className={styles.alertTitle}>
              {alertModal.title}
            </h2>
            <p className={styles.alertMessage}>{alertModal.message}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
              onClick={() => setAlertModal(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}