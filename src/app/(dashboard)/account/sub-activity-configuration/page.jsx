"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./sub-activity-configuration.module.css";

const MAIN_COMPONENTS = [
  "Production and Productivity Improvement",
  "Marketing ,value addtion and income generating activities",
  "Veterinary Public Health Promotion",
  "Capacity Development",
  "Test component",
];

const SUB_COMPONENTS_BY_MAIN = {
  "Production and Productivity Improvement": [
    "Milk Production Development",
    "Meat Production Development",
    "Egg Production Development",
  ],
  "Marketing ,value addtion and income generating activities": [
    "Quality improvement and technical guidance",
    "Industries and enterprise promotion with private sector",
  ],
  "Veterinary Public Health Promotion": ["Zoonotic disease control"],
  "Capacity Development": [
    "Institutional development of beneficiaries",
    "Capacity development of Government",
  ],
  "Test component": [],
};

const BOARD_ACTIVITIES_BY_SUB = {
  "Milk Production Development": [
    "Dairy Farm Development up to commercial Level",
    "Provide farm-gate technical service",
    "Expand AI service",
    "Natural Breeding promotion in selected herds",
    "Animal Feed resource development",
    "Provide technical support to control mastitis",
    "Improve Health staus in cattle and buffaloes",
  ],
  "Meat Production Development": [
    "Commercial goat and sheep farming promotion",
    "Poultry meat production improvement",
  ],
  "Egg Production Development": [
    "Layer farm productivity improvement",
    "Quality chick supply promotion",
  ],
  "Quality improvement and technical guidance": [
    "Dairy & meat product quality assurance",
  ],
  "Industries and enterprise promotion with private sector": [
    "Establishment of sales outlets",
  ],
  "Zoonotic disease control": [
    "Enhance immunity against rabies among dog population",
    "Dog population control",
  ],
  "Institutional development of beneficiaries": [
    "Farmer society strengthening",
  ],
  "Capacity development of Government": [
    "Create pleasant working environment",
    "All essential data are recorded and analyzed",
    "Infrastructure development in the Thirappane farm",
    "Establish demonstration unit at Thirappane farm",
    "Livestock Promotion",
    "Enhance competency in officers",
  ],
};

const INITIAL_SUB_ACTIVITIES = [
  {
    id: 1,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 9:54:55 PM",
    mainComponent: "Production and Productivity Improvement",
    subComponent: "Milk Production Development",
    boardActivity: "Dairy Farm Development up to commercial Level",
    subActivity: "Supply quality milking cows",
  },
  {
    id: 2,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 9:55:22 PM",
    mainComponent: "Production and Productivity Improvement",
    subComponent: "Milk Production Development",
    boardActivity: "Dairy Farm Development up to commercial Level",
    subActivity: "Construction of cattle sheds",
  },
  {
    id: 3,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 9:56:10 PM",
    mainComponent: "Production and Productivity Improvement",
    subComponent: "Milk Production Development",
    boardActivity: "Dairy Farm Development up to commercial Level",
    subActivity: "Supply machinery (milking machines,chaff cutter etc)",
  },
  {
    id: 30,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "12/2/2026 10:43:37 AM",
    mainComponent: "Production and Productivity Improvement",
    subComponent: "Milk Production Development",
    boardActivity: "Dairy Farm Development up to commercial Level",
    subActivity: "a",
  },
  {
    id: 11,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 10:12:00 PM",
    mainComponent: "Marketing ,value addtion and income generating activities",
    subComponent: "Industries and enterprise promotion with private sector",
    boardActivity: "Establishment of sales outlets",
    subActivity: "Regional outlet setup support",
  },
  {
    id: 12,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 10:20:00 PM",
    mainComponent: "Veterinary Public Health Promotion",
    subComponent: "Zoonotic disease control",
    boardActivity: "Enhance immunity against rabies among dog population",
    subActivity: "Vaccination camp program",
  },
  {
    id: 13,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 10:30:00 PM",
    mainComponent: "Capacity Development",
    subComponent: "Capacity development of Government",
    boardActivity: "Enhance competency in officers",
    subActivity: "Technical training workshop",
  },
];

const COLUMNS = [
  { key: "id", label: "Id" },
  { key: "createdBy", label: "Created By" },
  { key: "createdDate", label: "Created Date" },
  { key: "boardActivity", label: "Board Activity" },
  { key: "subActivity", label: "Sub Activity" },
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

function SearchableSelectField({
  id,
  label,
  value,
  options,
  placeholder = "choose one of the following",
  isBlocked,
  onBlockedClick,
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

  const handleToggleOpen = () => {
    if (isBlocked) {
      setIsOpen(false);
      if (onBlockedClick) onBlockedClick();
      return;
    }

    setIsOpen((prev) => {
      const next = !prev;
      if (next) setQuery("");
      return next;
    });
  };

  return (
    <div className={styles.fieldGroup} ref={wrapRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <button
          id={id}
          type="button"
          className={`${styles.selectBtn} ${isOpen ? styles.selectBtnOpen : ""}`}
          onClick={handleToggleOpen}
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
                aria-label={`Search ${label}`}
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
    </div>
  );
}

export default function SubActivityConfigurationPage() {
  const [rows, setRows] = useState(INITIAL_SUB_ACTIVITIES);
  const [mainComponent, setMainComponent] = useState("");
  const [subComponent, setSubComponent] = useState("");
  const [boardActivity, setBoardActivity] = useState("");

  const [hasLoadedData, setHasLoadedData] = useState(false);
  const [activeTopBtn, setActiveTopBtn] = useState("view");

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [copyToast, setCopyToast] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSubActivityName, setNewSubActivityName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [alertModal, setAlertModal] = useState(null);

  const subComponentOptions = useMemo(() => {
    if (!mainComponent) return [];
    return SUB_COMPONENTS_BY_MAIN[mainComponent] || [];
  }, [mainComponent]);

  const boardActivityOptions = useMemo(() => {
    if (!subComponent) return [];
    return BOARD_ACTIVITIES_BY_SUB[subComponent] || [];
  }, [subComponent]);

  const showSltError = (resetOnClose = false) => {
    setAlertModal({
      type: "error",
      title: "Error !",
      message: "SLT Error , undefined",
      resetOnClose,
    });
  };

  const handleMainChange = (selectedMain) => {
    setMainComponent(selectedMain);
    setSubComponent("");
    setBoardActivity("");
    setHasLoadedData(false);
  };

  const handleSubChange = (selectedSub) => {
    setSubComponent(selectedSub);
    setBoardActivity("");
    setHasLoadedData(false);
  };

  const handleBoardChange = (selectedBoard) => {
    setBoardActivity(selectedBoard);
    setHasLoadedData(false);
  };

  const resetFiltersToInitial = () => {
    setMainComponent("");
    setSubComponent("");
    setBoardActivity("");
    setHasLoadedData(false);
    setActiveTopBtn("view");
  };

  const handleViewDataClick = () => {
    setActiveTopBtn("view");

    if (!mainComponent || !subComponent || !boardActivity) {
      showSltError(false);
      return;
    }

    setHasLoadedData(true);
    setCurrentPage(1);
  };

  const handleOpenAddModal = () => {
    setActiveTopBtn("add");
    setNewSubActivityName("");
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setActiveTopBtn("view");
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
    const byFilters = rows.filter((r) => {
      const matchMain = !mainComponent || r.mainComponent === mainComponent;
      const matchSub = !subComponent || r.subComponent === subComponent;
      const matchBoard = !boardActivity || r.boardActivity === boardActivity;
      return matchMain && matchSub && matchBoard;
    });

    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? byFilters
      : byFilters.filter(
          (r) =>
            String(r.id).toLowerCase().includes(q) ||
            String(r.createdBy).toLowerCase().includes(q) ||
            String(r.createdDate).toLowerCase().includes(q) ||
            String(r.boardActivity).toLowerCase().includes(q) ||
            String(r.subActivity).toLowerCase().includes(q)
        );

    if (!sortConfig.key) return searched;

    return [...searched].sort((a, b) => {
      if (sortConfig.key === "id") {
        return sortConfig.direction === "asc" ? a.id - b.id : b.id - a.id;
      }
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [rows, mainComponent, subComponent, boardActivity, searchQuery, sortConfig]);

  const totalEntries = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredRows.slice(startIdx, startIdx + pageSize);

  const handleCopyRows = async () => {
    const text = filteredRows
      .map(
        (r) =>
          `${r.id}\t${r.createdBy}\t${r.createdDate}\t${r.boardActivity}\t${r.subActivity}`
      )
      .join("\n");

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore clipboard permission errors
    }

    setCopyToast(
      `Copied ${filteredRows.length} ${
        filteredRows.length === 1 ? "row" : "rows"
      } to clipboard`
    );
    window.setTimeout(() => {
      setCopyToast(null);
    }, 2200);
  };

  const handleExportFile = (ext, mimeType) => {
    const header = "Id,Created By,Created Date,Board Activity,Sub Activity";
    const body = filteredRows.map(
      (r) =>
        `"${r.id}","${r.createdBy}","${r.createdDate}","${String(
          r.boardActivity
        ).replace(/"/g, '""')}","${String(r.subActivity).replace(/"/g, '""')}"`
    );
    const blob = new Blob([[header, ...body].join("\n")], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Sub_Activity_Configuration.${ext}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmed = newSubActivityName.trim();
    if (!trimmed) return;

    const nextId =
      rows.length > 0 ? Math.max(...rows.map((r) => Number(r.id) || 0)) + 1 : 1;
    const now = new Date();
    const formattedDate = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()} ${now.toLocaleTimeString(
      "en-US",
      { hour12: true }
    )}`;

    setRows((prev) => [
      ...prev,
      {
        id: nextId,
        createdBy: "901920664V-MR. SANDUN",
        createdDate: formattedDate,
        mainComponent:
          mainComponent || "Production and Productivity Improvement",
        subComponent: subComponent || "Milk Production Development",
        boardActivity:
          boardActivity || "Dairy Farm Development up to commercial Level",
        subActivity: trimmed,
      },
    ]);

    setIsAddModalOpen(false);
    setAlertModal({
      type: "success",
      title: "Success!",
      message: "Data added successfully",
      resetOnClose: true,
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

    setRows((prev) => prev.filter((item) => item.id !== targetId));
    setDeleteTarget(null);
    setAlertModal({
      type: "success",
      title: "Successfully removed.",
      message: "Data has been removed successfully",
      resetOnClose: false,
    });
  };

  const handleAlertOk = () => {
    const shouldReset = Boolean(alertModal?.resetOnClose);
    setAlertModal(null);
    if (shouldReset) {
      resetFiltersToInitial();
    }
  };

  const isAllSelected = Boolean(mainComponent && subComponent && boardActivity);

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Sub Activity Configuration</h1>

        <div className={styles.filterRow}>
          <SearchableSelectField
            id="subActMainComponentSelect"
            label="Main Component"
            value={mainComponent}
            options={MAIN_COMPONENTS}
            onSelect={handleMainChange}
          />

          <SearchableSelectField
            id="subActSubComponentSelect"
            label="Sub Component"
            value={subComponent}
            options={subComponentOptions}
            isBlocked={!mainComponent}
            onBlockedClick={() => showSltError(false)}
            onSelect={handleSubChange}
          />

          <SearchableSelectField
            id="subActBoardActivitySelect"
            label="Board Activity"
            value={boardActivity}
            options={boardActivityOptions}
            isBlocked={!mainComponent || !subComponent}
            onBlockedClick={() => showSltError(false)}
            onSelect={handleBoardChange}
          />

          <div className={styles.actionCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              View data
            </span>
            <button
              type="button"
              className={`${styles.viewDataBtn} ${
                isAllSelected ? styles.viewDataReady : ""
              }`}
              onClick={handleViewDataClick}
            >
              View data
            </button>
          </div>

          <div className={styles.actionCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              Add Sub Activity
            </span>
            <button
              type="button"
              className={`${styles.addSubActBtn} ${
                activeTopBtn === "add" ? styles.addSubActBtnActive : ""
              }`}
              onClick={handleOpenAddModal}
            >
              Add Sub Activity
            </button>
          </div>
        </div>

        <div className={styles.topDividerLine} />

        {hasLoadedData && (
          <div className={styles.toolbarRow}>
            <div className={styles.exportGroup}>
              <button
                type="button"
                className={styles.exportBtn}
                onClick={handleCopyRows}
              >
                Copy
              </button>
              <button
                type="button"
                className={styles.exportBtn}
                onClick={() => handleExportFile("csv", "text/csv;charset=utf-8;")}
              >
                CSV
              </button>
              <button
                type="button"
                className={styles.exportBtn}
                onClick={() =>
                  handleExportFile("xls", "application/vnd.ms-excel;charset=utf-8;")
                }
              >
                Excel
              </button>
              <button
                type="button"
                className={styles.exportBtn}
                onClick={() => window.print()}
              >
                PDF
              </button>
            </div>

            <div className={styles.searchGroup}>
              <label htmlFor="subActivitySearch" className={styles.searchLabel}>
                Search:
              </label>
              <input
                id="subActivitySearch"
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
        )}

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
                        {hasLoadedData && (
                          <SortTriangles
                            direction={sortConfig.direction}
                            isActive={isSorted}
                          />
                        )}
                      </button>
                    </th>
                  );
                })}
                {hasLoadedData && (
                  <th className={styles.thAction} aria-label="Delete" />
                )}
              </tr>
            </thead>
            {hasLoadedData && (
              <tbody>
                {visibleRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={COLUMNS.length + 1}
                      className={styles.emptyTd}
                    >
                      No data available in table
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((row) => (
                    <tr key={row.id} className={styles.dataTr}>
                      <td className={styles.td}>{row.id}</td>
                      <td className={styles.td}>{row.createdBy}</td>
                      <td className={styles.td}>{row.createdDate}</td>
                      <td className={styles.td}>{row.boardActivity}</td>
                      <td className={styles.td}>{row.subActivity}</td>
                      <td className={styles.tdAction}>
                        <button
                          type="button"
                          className={styles.deleteBtn}
                          aria-label={`Delete ${row.subActivity}`}
                          title="Delete"
                          onClick={() => handleRequestDelete(row)}
                        >
                          <svg
                            width="14"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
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
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            )}
          </table>
        </div>

        {hasLoadedData && (
          <div className={styles.paginationBar}>
            <p className={styles.infoText}>
              Showing {totalEntries === 0 ? 0 : startIdx + 1} to{" "}
              {Math.min(startIdx + pageSize, totalEntries)} of {totalEntries}{" "}
              entries
            </p>

            <div className={styles.paginationControls}>
              <button
                type="button"
                className={styles.navTextBtn}
                onClick={() =>
                  setCurrentPage((p) => (p > 1 ? p - 1 : 1))
                }
              >
                Previous
              </button>

              <button
                type="button"
                className={styles.activePageBtn}
                onClick={() => setCurrentPage(safePage)}
              >
                {safePage}
              </button>

              <button
                type="button"
                className={styles.navTextBtn}
                onClick={() =>
                  setCurrentPage((p) => (p < totalPages ? p + 1 : totalPages))
                }
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Terminate entry Confirmation Modal */}
      {deleteTarget && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terminateSubActTitle"
        >
          <div className={styles.confirmModalCard}>
            <div className={styles.confirmModalHeader}>
              <h2 id="terminateSubActTitle" className={styles.confirmModalTitle}>
                Terminate entry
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
              Are you sure do you want to remove from the system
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

      {/* Copy to Clipboard Toast */}
      {copyToast && (
        <div className={styles.copyToastCard} role="status" aria-live="polite">
          <div className={styles.copyToastTitle}>Copy to clipboard</div>
          <div className={styles.copyToastBody}>{copyToast}</div>
        </div>
      )}

      {/* Add new Element Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addSubActModalTitle"
        >
          <div className={styles.addModalCard}>
            <div className={styles.addModalHeader}>
              <h2 id="addSubActModalTitle" className={styles.addModalTitle}>
                Add new Element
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

            <form onSubmit={handleAddSubmit} className={styles.addModalBody}>
              <div className={styles.sectionHeading}>Element details</div>

              <div className={styles.modalFieldGroup}>
                <label
                  htmlFor="newSubActivityInput"
                  className={styles.modalFieldLabel}
                >
                  Sub Activity
                </label>
                <input
                  id="newSubActivityInput"
                  type="text"
                  className={styles.modalInput}
                  value={newSubActivityName}
                  onChange={(e) => setNewSubActivityName(e.target.value)}
                  autoFocus
                />
              </div>

              <div className={styles.addModalFooter}>
                <button type="submit" className={styles.modalSubmitBtn}>
                  Submit
                </button>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={handleCloseAddModal}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success / Error Maroon Modal */}
      {alertModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="subActAlertTitle"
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
            <h2 id="subActAlertTitle" className={styles.alertTitle}>
              {alertModal.title}
            </h2>
            <p className={styles.alertMessage}>{alertModal.message}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
              onClick={handleAlertOk}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}