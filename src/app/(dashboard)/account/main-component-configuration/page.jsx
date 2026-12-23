"use client";

import React, { useMemo, useState } from "react";
import styles from "./main-component-configuration.module.css";

const INITIAL_COMPONENTS = [
  {
    id: 1,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 7:08:50 PM",
    mainComponent: "Production and Productivity Improvement",
  },
  {
    id: 2,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 7:08:50 PM",
    mainComponent: "Marketing ,value addtion and income generating activities",
  },
  {
    id: 3,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 7:08:50 PM",
    mainComponent: "Veterinary Public Health Promotion",
  },
  {
    id: 4,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "7/18/2020 7:08:50 PM",
    mainComponent: "Capacity Development",
  },
  {
    id: 5,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "3/15/2021 7:00:25 PM",
    mainComponent: "Test component",
  },
];

const COLUMNS = [
  { key: "id", label: "Id" },
  { key: "createdBy", label: "Created By" },
  { key: "createdDate", label: "Created Date" },
  { key: "mainComponent", label: "Main Component" },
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

export default function MainComponentConfigurationPage() {
  const [rows, setRows] = useState(INITIAL_COMPONENTS);
  const [hasLoadedData, setHasLoadedData] = useState(false);
  const [activeTopBtn, setActiveTopBtn] = useState("view");

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [copyToast, setCopyToast] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newComponentName, setNewComponentName] = useState("");

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(null);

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
      ? rows
      : rows.filter(
          (r) =>
            String(r.id).toLowerCase().includes(q) ||
            String(r.createdBy).toLowerCase().includes(q) ||
            String(r.createdDate).toLowerCase().includes(q) ||
            String(r.mainComponent).toLowerCase().includes(q)
        );

    if (!sortConfig.key) return base;

    return [...base].sort((a, b) => {
      if (sortConfig.key === "id") {
        return sortConfig.direction === "asc" ? a.id - b.id : b.id - a.id;
      }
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

  const handleViewDataClick = () => {
    setActiveTopBtn("view");
    setHasLoadedData(true);
  };

  const handleOpenAddModal = () => {
    setActiveTopBtn("add");
    setNewComponentName("");
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setActiveTopBtn("view");
  };

  const handleCopyRows = async () => {
    const text = filteredRows
      .map(
        (r) =>
          `${r.id}\t${r.createdBy}\t${r.createdDate}\t${r.mainComponent}`
      )
      .join("\n");

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore clipboard permission errors in restricted environments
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
    const header = "Id,Created By,Created Date,Main Component";
    const body = filteredRows.map(
      (r) =>
        `"${r.id}","${r.createdBy}","${r.createdDate}","${String(
          r.mainComponent
        ).replace(/"/g, '""')}"`
    );
    const blob = new Blob([[header, ...body].join("\n")], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Main_Component_Configuration.${ext}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleRequestDelete = (row) => {
    setDeleteTarget(row);
  };

  const handleCancelDelete = () => {
    setDeleteTarget(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetRow = deleteTarget;
    setDeleteTarget(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      setRows((prev) => prev.filter((item) => item.id !== targetRow.id));
      setIsSubmitting(false);
      setSuccessModal({
        title: "Successfully removed.",
        message: "Data has been removed successfully",
      });
    }, 850);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmed = newComponentName.trim();
    if (!trimmed) return;

    setIsAddModalOpen(false);
    setIsSubmitting(true);

    window.setTimeout(() => {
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
          mainComponent: trimmed,
        },
      ]);

      setIsSubmitting(false);
      setSuccessModal({
        title: "Success!",
        message: "Data added successfully",
      });
    }, 850);
  };

  const handleSuccessOk = () => {
    setSuccessModal(null);
    setActiveTopBtn("view");
    setHasLoadedData(true);
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <div className={styles.headerRow}>
          <h1 className={styles.pageTitle}>Main Component Configuration</h1>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={`${styles.viewDataBtn} ${
                activeTopBtn === "view" ? styles.viewDataBtnActive : ""
              }`}
              onClick={handleViewDataClick}
            >
              View data
            </button>

            <button
              type="button"
              className={`${styles.addComponentBtn} ${
                activeTopBtn === "add" ? styles.addComponentBtnActive : ""
              }`}
              onClick={handleOpenAddModal}
            >
              Add Main Component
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
              <label htmlFor="mainCompSearch" className={styles.searchLabel}>
                Search:
              </label>
              <input
                id="mainCompSearch"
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
                      <td className={styles.td}>{row.mainComponent}</td>
                      <td className={styles.tdAction}>
                        <button
                          type="button"
                          className={styles.deleteBtn}
                          aria-label={`Delete ${row.mainComponent}`}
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
          aria-labelledby="terminateEntryTitle"
        >
          <div className={styles.confirmModalCard}>
            <div className={styles.confirmModalHeader}>
              <h2 id="terminateEntryTitle" className={styles.confirmModalTitle}>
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
              Are you sure you want to remove{" "}
              <strong>{deleteTarget.mainComponent}</strong> from the system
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
          aria-labelledby="addElementTitle"
        >
          <div className={styles.addModalCard}>
            <div className={styles.addModalHeader}>
              <h2 id="addElementTitle" className={styles.addModalTitle}>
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
                  htmlFor="newMainComponentInput"
                  className={styles.modalFieldLabel}
                >
                  Main Component
                </label>
                <input
                  id="newMainComponentInput"
                  type="text"
                  className={styles.modalInput}
                  value={newComponentName}
                  onChange={(e) => setNewComponentName(e.target.value)}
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

      {/* Submitting / Deleting Loader Overlay */}
      {isSubmitting && (
        <div className={styles.loaderBackdrop} aria-live="polite">
          <svg
            className={styles.deerLoader}
            width="96"
            height="96"
            viewBox="0 0 96 96"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M26 68L31 50L22 39L14 42M22 39L19 28M31 50L56 48L67 36L73 39L64 52L66 72M56 48L52 72M31 50L28 72M67 36L69 24L65 17M69 24L74 18"
              stroke="#c89d28"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Success / Removed Modal */}
      {successModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="successModalTitle"
        >
          <div className={styles.successModalBox}>
            <div className={styles.successIconRing} aria-hidden="true">
              ✓
            </div>
            <h2 id="successModalTitle" className={styles.successTitle}>
              {successModal.title}
            </h2>
            <p className={styles.successMessage}>{successModal.message}</p>
            <button
              type="button"
              className={styles.successOkBtn}
              onClick={handleSuccessOk}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}