"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./vote-list.module.css";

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

const INITIAL_VOTES = [
  {
    id: 1,
    accountType: "CAPEX BUDGET",
    mainVote: "2001",
    mainVoteName: "BUILDINGS AND CONSTRUCTION",
    subVoteNo: "2001-1",
    subVoteName: "VETERINARY OFFICE RENOVATION",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 2,
    accountType: "CAPEX BUDGET",
    mainVote: "2001",
    mainVoteName: "BUILDINGS AND CONSTRUCTION",
    subVoteNo: "2001-2",
    subVoteName: "REPAIR OF OFFICIAL QUARTERS",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 3,
    accountType: "CAPEX BUDGET",
    mainVote: "2001",
    mainVoteName: "BUILDINGS AND CONSTRUCTION",
    subVoteNo: "2001-3",
    subVoteName: "REPAIR OF OFFICIAL QUARTERS",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 4,
    accountType: "CAPEX BUDGET",
    mainVote: "2001",
    mainVoteName: "BUILDINGS AND CONSTRUCTION",
    subVoteNo: "2001-4",
    subVoteName: "RENOVATION OF THE PROVINCIAL DIRECTOR'S OFFICE",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 5,
    accountType: "CAPEX BUDGET",
    mainVote: "2003",
    mainVoteName: "VEHICLE",
    subVoteNo: "2003-1",
    subVoteName: "VEHICLE",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 6,
    accountType: "CAPEX BUDGET",
    mainVote: "2101",
    mainVoteName: "VEHICLE",
    subVoteNo: "2101-1",
    subVoteName: "VEHICLE",
    minLimit: "150",
    maxLimit: "150",
  },
  {
    id: 7,
    accountType: "CAPEX BUDGET",
    mainVote: "2102",
    mainVoteName: "FURNITURE AND OFFICE EQUIPMENT",
    subVoteNo: "2102-1",
    subVoteName: "FURNITURE AND OFFICE EQUIPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 8,
    accountType: "CAPEX BUDGET",
    mainVote: "2102",
    mainVoteName: "FURNITURE AND OFFICE EQUIPMENT",
    subVoteNo: "2102-2",
    subVoteName: "FURNITURE AND OFFICE EQUIPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 9,
    accountType: "CAPEX BUDGET",
    mainVote: "2103",
    mainVoteName: "MACHINERY AND MACHINERY",
    subVoteNo: "2103-1",
    subVoteName: "MACHINERY AND MACHINERY",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 10,
    accountType: "CAPEX BUDGET",
    mainVote: "2104",
    mainVoteName: "BUILDING AND CONSTRUCTION",
    subVoteNo: "2104-1",
    subVoteName: "CONSTRUCTION OF VETERINARY OFFICES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 11,
    accountType: "CAPEX BUDGET",
    mainVote: "2104",
    mainVoteName: "BUILDING AND CONSTRUCTION",
    subVoteNo: "2104-2",
    subVoteName: "PROVINCIAL DEVELOPMENT ACTIVITIES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 12,
    accountType: "CAPEX BUDGET",
    mainVote: "2109",
    mainVoteName: "INTANGIBLE ASSETS",
    subVoteNo: "2109-1",
    subVoteName: "INSTALLING A DATA MANAGEMENT SYSTEM",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 13,
    accountType: "CAPEX BUDGET",
    mainVote: "2202",
    mainVoteName: "DEVELOPMENT ASSISTANCE",
    subVoteNo: "2202-1",
    subVoteName: "DEVELOPMENT OF ANIMAL PRODUCTION",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 14,
    accountType: "CAPEX BUDGET",
    mainVote: "2202",
    mainVoteName: "DEVELOPMENT ASSISTANCE",
    subVoteNo: "2202-2",
    subVoteName:
      "PROJECT TO ADAPT THE AGRICULTURAL COMMUNITY TO THE ADVERSE EFFECTS OF CLIMATE CHANGE",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 15,
    accountType: "CAPEX BUDGET",
    mainVote: "2202",
    mainVoteName: "DEVELOPMENT ASSISTANCE",
    subVoteNo: "2202-3",
    subVoteName: "ANIMAL DEVELOPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 16,
    accountType: "CAPEX BUDGET",
    mainVote: "2202",
    mainVoteName: "DEVELOPMENT ASSISTANCE",
    subVoteNo: "2202-4",
    subVoteName: "PUBLIC HEALTH VETERINARY SERVICES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 17,
    accountType: "CAPEX BUDGET",
    mainVote: "2202",
    mainVoteName: "DEVELOPMENT ASSISTANCE",
    subVoteNo: "2202-5",
    subVoteName: "SMALL AND MEDIUM SCALE FARM PROMOTION",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 18,
    accountType: "CAPEX BUDGET",
    mainVote: "2401",
    mainVoteName: "KNOWLEDGE AND ORGANIZATIONAL DEVELOPMENT",
    subVoteNo: "2401-1",
    subVoteName: "KNOWLEDGE AND ORGANIZATIONAL DEVELOPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 19,
    accountType: "CAPEX BUDGET",
    mainVote: "2502",
    mainVoteName: "INVESTMENTS",
    subVoteNo: "2502-1",
    subVoteName: "ANIMAL DEVELOPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 20,
    accountType: "CAPEX BUDGET",
    mainVote: "2502",
    mainVoteName: "INVESTMENTS",
    subVoteNo: "2502-2",
    subVoteName: "PUBLIC HEALTH VETERINARY SERVICES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 21,
    accountType: "CAPEX BUDGET",
    mainVote: "2502",
    mainVoteName: "INVESTMENTS",
    subVoteNo: "2502-3",
    subVoteName: "SMALL AND MEDIUM SCALE FARM PROMOTION",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 22,
    accountType: "CAPEX BUDGET",
    mainVote: "2502",
    mainVoteName: "INVESTMENTS",
    subVoteNo: "2502-4",
    subVoteName:
      "PROJECT TO ADAPT THE AGRICULTURAL COMMUNITY TO THE ADVERSE EFFECTS OF CLIMATE CHANGE",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 23,
    accountType: "CAPEX BUDGET",
    mainVote: "2601",
    mainVoteName: "INFRASTRUCTURE",
    subVoteNo: "2601-1",
    subVoteName: "FARM INFRASTRUCTURE DEVELOPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 24,
    accountType: "CAPEX BUDGET",
    mainVote: "2701",
    mainVoteName: "EQUIPMENT",
    subVoteNo: "2701-1",
    subVoteName: "LABORATORY EQUIPMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 25,
    accountType: "OPEX BUDGET",
    mainVote: "1102",
    mainVoteName: "TRAVELLING - FOREIGN",
    subVoteNo: "1102-1",
    subVoteName: "TRAVELLING - FOREIGN",
    minLimit: "100000",
    maxLimit: "1000000",
  },
  {
    id: 26,
    accountType: "OPEX BUDGET",
    mainVote: "1001",
    mainVoteName: "SALARIES AND WAGES",
    subVoteNo: "1001-1",
    subVoteName: "SALARIES AND WAGES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 27,
    accountType: "OPEX BUDGET",
    mainVote: "1002",
    mainVoteName: "OVERTIME AND HOLIDAY PAYMENTS",
    subVoteNo: "1002-1",
    subVoteName: "OVERTIME AND HOLIDAY PAYMENTS",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 28,
    accountType: "OPEX BUDGET",
    mainVote: "1003",
    mainVoteName: "OTHER ALLOWANCES",
    subVoteNo: "1003-1",
    subVoteName: "OTHER ALLOWANCES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 29,
    accountType: "OPEX BUDGET",
    mainVote: "1101",
    mainVoteName: "TRAVELLING - DOMESTIC",
    subVoteNo: "1101-1",
    subVoteName: "TRAVELLING - DOMESTIC",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 30,
    accountType: "OPEX BUDGET",
    mainVote: "1201",
    mainVoteName: "STATIONARY AND OFFICE REQUISITES",
    subVoteNo: "1201-1",
    subVoteName: "STATIONARY AND OFFICE REQUISITES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 31,
    accountType: "OPEX BUDGET",
    mainVote: "1202",
    mainVoteName: "FUEL AND LUBRICANTS (INCLUDING FUEL ALLOWANCES)",
    subVoteNo: "1202-1",
    subVoteName: "FUEL AND LUBRICANTS (INCLUDING FUEL ALLOWANCES)",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 32,
    accountType: "OPEX BUDGET",
    mainVote: "1203",
    mainVoteName: "DIETS AND UNIFORMS",
    subVoteNo: "1203-1",
    subVoteName: "DIETS AND UNIFORMS",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 33,
    accountType: "OPEX BUDGET",
    mainVote: "1204",
    mainVoteName: "MEDICAL SUPPLIES",
    subVoteNo: "1204-1",
    subVoteName: "MEDICAL SUPPLIES",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 34,
    accountType: "OPEX BUDGET",
    mainVote: "1205",
    mainVoteName: "OTHERS",
    subVoteNo: "1205-1",
    subVoteName: "NEWS SETTINGS",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 35,
    accountType: "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
    mainVote: "5345345345",
    mainVoteName: "TEST",
    subVoteNo: "5345345345",
    subVoteName: "TEST1",
    minLimit: "10000",
    maxLimit: "10000",
  },
  {
    id: 36,
    accountType: "COMMERCIAL ADVANCE PAYMENT",
    mainVote: "62222",
    mainVoteName: "COMMERCIAL ADVANCE PAYMENT",
    subVoteNo: "62222",
    subVoteName: "COMMERCIAL ADVANCE PAYMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 37,
    accountType: "DEPOSIT PAYMENT - OTHER",
    mainVote: "DEP_OTHER_01",
    mainVoteName: "DEP_OTHER",
    subVoteNo: "DEP_OTHER_01",
    subVoteName: "DEP_OTHER",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 38,
    accountType: "PUBLIC ADVANCE B PAYMENT",
    mainVote: "62201",
    mainVoteName: "PUBLIC ADVANCE B PAYMENT",
    subVoteNo: "62201",
    subVoteName: "PUBLIC ADVANCE B PAYMENT",
    minLimit: "",
    maxLimit: "",
  },
  {
    id: 39,
    accountType: "TEMPORARY PAYMENT",
    mainVote: "SUB8001",
    mainVoteName: "SUP IMPREST",
    subVoteNo: "SUB8001",
    subVoteName: "SUP IMPREST",
    minLimit: "",
    maxLimit: "",
  },
];

const COLUMNS = [
  { key: "mainVote", label: "Main Vote" },
  { key: "mainVoteName", label: "Main Vote Name" },
  { key: "subVoteNo", label: "Sub Vote / Receipt No" },
  { key: "subVoteName", label: "Sub Vote Name/ Receipt Name" },
  { key: "minLimit", label: "Min Limit Of Receipt" },
  { key: "maxLimit", label: "Max Limit Of Cost" },
];

const EMPTY_ADD_FORM = {
  accountType: "",
  mainVote: "",
  mainVoteName: "",
  subVoteNo: "",
  subVoteName: "",
  minLimit: "",
  maxLimit: "",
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
  dropUp = false,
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
        <div
          className={`${styles.dropdownMenu} ${
            dropUp ? styles.dropdownMenuUp : ""
          }`}
        >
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
                    {opt}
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

export default function VoteListPage() {
  const [votes, setVotes] = useState(INITIAL_VOTES);
  const [accountType, setAccountType] = useState("");
  const [hasLoadedData, setHasLoadedData] = useState(false);

  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const [editTarget, setEditTarget] = useState(null);
  const [editMinLimit, setEditMinLimit] = useState("");
  const [editMaxLimit, setEditMaxLimit] = useState("");

  const [deleteTarget, setDeleteTarget] = useState(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addForm, setAddForm] = useState(EMPTY_ADD_FORM);

  const [alertModal, setAlertModal] = useState(null);

  const handleAccountTypeChange = (selected) => {
    setAccountType(selected);
    setHasLoadedData(false);
    setCurrentPage(1);
  };

  const handleViewData = () => {
    setHasLoadedData(true);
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

  const filteredVotes = useMemo(() => {
    const byType = !accountType
      ? []
      : votes.filter((v) => v.accountType === accountType);

    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? byType
      : byType.filter(
          (v) =>
            String(v.mainVote).toLowerCase().includes(q) ||
            String(v.mainVoteName).toLowerCase().includes(q) ||
            String(v.subVoteNo).toLowerCase().includes(q) ||
            String(v.subVoteName).toLowerCase().includes(q) ||
            String(v.minLimit).toLowerCase().includes(q) ||
            String(v.maxLimit).toLowerCase().includes(q)
        );

    if (!sortConfig.key) return searched;

    return [...searched].sort((a, b) => {
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [votes, accountType, searchQuery, sortConfig]);

  const totalEntries = filteredVotes.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredVotes.slice(startIdx, startIdx + pageSize);

  const handleOpenEditModal = (row) => {
    setEditTarget(row);
    setEditMinLimit(row.minLimit ?? "");
    setEditMaxLimit(row.maxLimit ?? "");
  };

  const handleCloseEditModal = () => {
    setEditTarget(null);
  };

  const handleUpdateAllocationSubmit = (e) => {
    e.preventDefault();
    if (!editTarget) return;

    const targetId = editTarget.id;
    setVotes((prev) =>
      prev.map((item) =>
        item.id === targetId
          ? {
              ...item,
              minLimit: editMinLimit.trim(),
              maxLimit: editMaxLimit.trim(),
            }
          : item
      )
    );

    setEditTarget(null);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data Updated successfully",
    });
  };

  const handleRequestDelete = (row) => {
    setDeleteTarget(row);
  };

  const handleCancelDelete = () => {
    setDeleteTarget(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;

    setVotes((prev) => prev.filter((item) => item.id !== targetId));
    setDeleteTarget(null);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Vote deleted successfully",
    });
  };

  const handleOpenAddModal = () => {
    setAddForm({
      ...EMPTY_ADD_FORM,
      accountType: accountType || "",
    });
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddFieldChange = (field, value) => {
    setAddForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddVoteSubmit = (e) => {
    e.preventDefault();

    if (!addForm.accountType.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please select Account Type",
      });
      return;
    }
    if (!addForm.mainVote.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please enter Main Vote",
      });
      return;
    }
    if (!addForm.mainVoteName.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please enter Main Vote Name",
      });
      return;
    }
    if (!addForm.subVoteNo.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please enter Sub Vote / Receipt No",
      });
      return;
    }
    if (!addForm.subVoteName.trim()) {
      setAlertModal({
        type: "error",
        title: "Required.",
        message: "Please enter sub Vote Name",
      });
      return;
    }

    const nextId =
      votes.length > 0
        ? Math.max(...votes.map((v) => Number(v.id) || 0)) + 1
        : 1;

    setVotes((prev) => [
      ...prev,
      {
        id: nextId,
        accountType: addForm.accountType.trim(),
        mainVote: addForm.mainVote.trim(),
        mainVoteName: addForm.mainVoteName.trim(),
        subVoteNo: addForm.subVoteNo.trim(),
        subVoteName: addForm.subVoteName.trim(),
        minLimit: addForm.minLimit.trim(),
        maxLimit: addForm.maxLimit.trim(),
      },
    ]);

    setIsAddModalOpen(false);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data added successfully",
    });
  };

  const handleCloseAlertModal = () => {
    setAlertModal(null);
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Vote List</h1>

        <div className={styles.filterRow}>
          <div className={styles.fieldCol}>
            <label htmlFor="voteAccountTypeBtn" className={styles.label}>
              Account Type
            </label>
            <SearchableDropdown
              value={accountType}
              options={ACCOUNT_TYPES}
              placeholder="Nothing Selected"
              onSelect={handleAccountTypeChange}
            />
          </div>

          <div className={styles.actionCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              View Data
            </span>
            <button
              type="button"
              className={styles.viewDataBtn}
              onClick={handleViewData}
            >
              View Data
            </button>
          </div>

          <div className={styles.actionCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              Add New Vote
            </span>
            <button
              type="button"
              className={styles.addNewBtn}
              onClick={handleOpenAddModal}
            >
              + Add New Vote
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
            <label htmlFor="voteTableSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="voteTableSearch"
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
              {!hasLoadedData || visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length + 1} className={styles.emptyTd}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.id} className={styles.dataTr}>
                    <td className={styles.td}>{row.mainVote}</td>
                    <td className={styles.td}>{row.mainVoteName}</td>
                    <td className={styles.td}>{row.subVoteNo}</td>
                    <td className={styles.td}>{row.subVoteName}</td>
                    <td className={styles.td}>{row.minLimit}</td>
                    <td className={styles.td}>{row.maxLimit}</td>
                    <td className={styles.tdActions}>
                      <div className={styles.actionBtnGroup}>
                        <button
                          type="button"
                          className={styles.editIconBtn}
                          aria-label={`Edit ${row.subVoteName}`}
                          title="Update Allocations"
                          onClick={() => handleOpenEditModal(row)}
                        >
                          <svg
                            width="13"
                            height="13"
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

                        <button
                          type="button"
                          className={styles.deleteIconBtn}
                          aria-label={`Delete ${row.subVoteName}`}
                          title="Delete Vote"
                          onClick={() => handleRequestDelete(row)}
                        >
                          <svg
                            width="13"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.3"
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
            {!hasLoadedData || totalEntries === 0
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
              disabled={!hasLoadedData || safePage <= 1}
              onClick={() => setCurrentPage((p) => (p > 1 ? p - 1 : 1))}
            >
              Previous
            </button>

            {hasLoadedData && totalEntries > 0 && (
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
              disabled={!hasLoadedData || safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => (p < totalPages ? p + 1 : totalPages))
              }
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Update Allocations Modal */}
      {editTarget && (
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
                onClick={handleCloseEditModal}
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleUpdateAllocationSubmit}
              className={styles.formModalBody}
            >
              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="editMinLimitInput"
                    className={styles.modalLabel}
                  >
                    Min Limit of Receipt
                  </label>
                  <input
                    id="editMinLimitInput"
                    type="text"
                    className={styles.modalInput}
                    value={editMinLimit}
                    onChange={(e) => setEditMinLimit(e.target.value)}
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="editMaxLimitInput"
                    className={styles.modalLabel}
                  >
                    Max Limit of Cost
                  </label>
                  <input
                    id="editMaxLimitInput"
                    type="text"
                    className={styles.modalInput}
                    value={editMaxLimit}
                    onChange={(e) => setEditMaxLimit(e.target.value)}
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
                onClick={handleCancelDelete}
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
                onClick={handleCancelDelete}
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

      {/* Add New Vote Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addNewVoteTitle"
        >
          <div className={styles.formModalCard}>
            <div className={styles.formModalHeader}>
              <h2 id="addNewVoteTitle" className={styles.formModalTitle}>
                Add New Vote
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

            <form
              onSubmit={handleAddVoteSubmit}
              className={styles.formModalBody}
            >
              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Account Type</label>
                <SearchableDropdown
                  value={addForm.accountType}
                  options={ACCOUNT_TYPES}
                  placeholder="Nothing Selected"
                  onSelect={(val) => handleAddFieldChange("accountType", val)}
                />
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="addMainVoteInput"
                    className={styles.modalLabel}
                  >
                    Main Vote
                  </label>
                  <input
                    id="addMainVoteInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Main Vote"
                    value={addForm.mainVote}
                    onChange={(e) =>
                      handleAddFieldChange("mainVote", e.target.value)
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="addMainVoteNameInput"
                    className={styles.modalLabel}
                  >
                    Main Vote Name
                  </label>
                  <input
                    id="addMainVoteNameInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Main Vote Name"
                    value={addForm.mainVoteName}
                    onChange={(e) =>
                      handleAddFieldChange("mainVoteName", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="addSubVoteNoInput"
                    className={styles.modalLabel}
                  >
                    Sub Vote / Receipt No
                  </label>
                  <input
                    id="addSubVoteNoInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Sub Vote"
                    value={addForm.subVoteNo}
                    onChange={(e) =>
                      handleAddFieldChange("subVoteNo", e.target.value)
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="addSubVoteNameInput"
                    className={styles.modalLabel}
                  >
                    Sub Vote Name / Receipt Name
                  </label>
                  <input
                    id="addSubVoteNameInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Sub Vote Name"
                    value={addForm.subVoteName}
                    onChange={(e) =>
                      handleAddFieldChange("subVoteName", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="addMinLimitInput"
                    className={styles.modalLabel}
                  >
                    Minimum limit of receipt
                  </label>
                  <input
                    id="addMinLimitInput"
                    type="number"
                    className={styles.modalInput}
                    placeholder="Minimum limit of receipt"
                    value={addForm.minLimit}
                    onChange={(e) =>
                      handleAddFieldChange("minLimit", e.target.value)
                    }
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="addMaxLimitInput"
                    className={styles.modalLabel}
                  >
                    Maximum limit of cost
                  </label>
                  <input
                    id="addMaxLimitInput"
                    type="number"
                    className={styles.modalInput}
                    placeholder="Maximum limit of cost"
                    value={addForm.maxLimit}
                    onChange={(e) =>
                      handleAddFieldChange("maxLimit", e.target.value)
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
          aria-labelledby="voteAlertTitle"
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
            <h2 id="voteAlertTitle" className={styles.alertTitle}>
              {alertModal.title}
            </h2>
            <p className={styles.alertMessage}>{alertModal.message}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
              onClick={handleCloseAlertModal}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}