"use client";

import React, { useMemo, useState } from "react";
import styles from "./DiseaseConfiguration.module.css";

const INITIAL_DISEASE_ROWS = [
  {
    id: 5,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "11/8/2024 12:00:49 PM",
    diseaseName: "Lsd",
    category: "NORMAL",
    notifyEnabled: "YES",
  },
  {
    id: 6,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "11/21/2024 12:47:04 PM",
    diseaseName: "FMD",
    category: "OTHER",
    notifyEnabled: "YES",
  },
  {
    id: 7,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "2/3/2025 1:46:19 PM",
    diseaseName: "FMD",
    category: "OTHER",
    notifyEnabled: "YES",
  },
  {
    id: 8,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "2/3/2025 1:49:15 PM",
    diseaseName: "African Swine Fever",
    category: "OTHER",
    notifyEnabled: "YES",
  },
  {
    id: 9,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "2/3/2025 1:49:52 PM",
    diseaseName: "PPRS",
    category: "OTHER",
    notifyEnabled: "YES",
  },
  {
    id: 10,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "2/11/2025 1:46:37 PM",
    diseaseName: "FMD",
    category: "OTHER",
    notifyEnabled: "YES",
  },
];

const CATEGORY_OPTIONS = ["NORMAL", "OTHER"];
const NOTIFY_OPTIONS = ["No", "Yes"];

function escapeCsvValue(val) {
  const str = String(val ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function sanitizePdfText(val) {
  return String(val ?? "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildDiseaseReportPdfBlob(rows) {
  const lines = [
    "Disease Configuration",
    "Id | Created By | Created Date | Disease name | Category | Notifiy Enabled",
    ...rows.map(
      (r) =>
        `${r.id} | ${r.createdBy} | ${r.createdDate} | ${r.diseaseName} | ${r.category} | ${r.notifyEnabled}`
    ),
  ];

  const streamOps = ["BT", "/F1 11 Tf", "40 780 Td", "16 TL"];
  lines.forEach((line, idx) => {
    if (idx === 0) {
      streamOps.push("/F2 15 Tf");
      streamOps.push(`(${sanitizePdfText(line)}) Tj`);
      streamOps.push("/F1 10 Tf");
      streamOps.push("T*");
    } else if (idx === 1) {
      streamOps.push("/F2 9 Tf");
      streamOps.push(`(${sanitizePdfText(line)}) Tj`);
      streamOps.push("/F1 9 Tf");
      streamOps.push("T*");
    } else {
      streamOps.push(`(${sanitizePdfText(line)}) Tj`);
      streamOps.push("T*");
    }
  });
  streamOps.push("ET");

  const streamContent = streamOps.join("\n");
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 820] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export default function DiseaseConfigurationPage() {
  const [rows, setRows] = useState(INITIAL_DISEASE_ROWS);
  const [isTableVisible, setIsTableVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Add New Disease Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [diseaseName, setDiseaseName] = useState("");
  const [diseaseCategory, setDiseaseCategory] = useState("");
  const [enableNotification, setEnableNotification] = useState("No");

  // Terminate Entry Confirmation & Successfully Removed Modals
  const [rowToDelete, setRowToDelete] = useState(null);
  const [isRemovedModalOpen, setIsRemovedModalOpen] = useState(false);

  // Feedback message (Copy / Export / Add)
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSortColumn = (key) => {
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

  const getSortSymbol = (key) => {
    if (sortConfig.key !== key) return "▲";
    return sortConfig.direction === "asc" ? "▲" : "▼";
  };

  const processedRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? rows
      : rows.filter(
          (r) =>
            String(r.id).toLowerCase().includes(q) ||
            r.createdBy.toLowerCase().includes(q) ||
            r.createdDate.toLowerCase().includes(q) ||
            r.diseaseName.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            r.notifyEnabled.toLowerCase().includes(q)
        );

    if (!sortConfig.key) return searched;

    const sorted = [...searched].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];

      if (sortConfig.key === "id") {
        return Number(valA) - Number(valB);
      }
      return String(valA ?? "").localeCompare(String(valB ?? ""), undefined, {
        sensitivity: "base",
      });
    });

    return sortConfig.direction === "asc" ? sorted : sorted.reverse();
  }, [rows, searchQuery, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(processedRows.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return processedRows.slice(start, start + pageSize);
  }, [processedRows, safePage]);

  const handleViewData = () => {
    setIsTableVisible(true);
    setCurrentPage(1);
  };

  const handleOpenAddModal = () => {
    setDiseaseName("");
    setDiseaseCategory("");
    setEnableNotification("No");
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleSubmitAddDisease = (e) => {
    e.preventDefault();
    const trimmedName = diseaseName.trim() || "New Disease";
    const resolvedCategory = diseaseCategory || "NORMAL";
    const resolvedNotify = enableNotification.toUpperCase();

    const nextId =
      rows.length > 0
        ? Math.max(...rows.map((item) => Number(item.id) || 0)) + 1
        : 1;

    const now = new Date();
    const formattedDate = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()} ${now.toLocaleTimeString(
      "en-US"
    )}`;

    const newEntry = {
      id: nextId,
      createdBy: "197552201716-RAJAPAKSHA",
      createdDate: formattedDate,
      diseaseName: trimmedName,
      category: resolvedCategory,
      notifyEnabled: resolvedNotify,
    };

    setRows((prev) => [...prev, newEntry]);
    setIsTableVisible(true);
    setIsAddModalOpen(false);
    setFeedbackMessage(`"${trimmedName}" added to Disease Configuration.`);
  };

  const handleConfirmTerminate = () => {
    if (!rowToDelete) return;
    setRows((prev) => prev.filter((item) => item.id !== rowToDelete.id));
    setRowToDelete(null);
    setIsRemovedModalOpen(true);
  };

  const handleCopyTable = async () => {
    const headers = [
      "Id",
      "Created By",
      "Created Date",
      "Disease name",
      "Category",
      "Notifiy Enabled",
    ];
    const lines = [
      headers.join("\t"),
      ...processedRows.map((r) =>
        [
          r.id,
          r.createdBy,
          r.createdDate,
          r.diseaseName,
          r.category,
          r.notifyEnabled,
        ].join("\t")
      ),
    ];
    const textToCopy = lines.join("\n");

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setFeedbackMessage(`Copied ${processedRows.length} rows to clipboard.`);
    } catch {
      setFeedbackMessage("Unable to copy rows to clipboard.");
    }
  };

  const handleExportCsvOrExcel = (type) => {
    const headers = [
      "Id",
      "Created By",
      "Created Date",
      "Disease name",
      "Category",
      "Notifiy Enabled",
    ];
    const sep = type === "excel" ? "\t" : ",";
    const rowsData = processedRows.map((r) =>
      [
        r.id,
        r.createdBy,
        r.createdDate,
        r.diseaseName,
        r.category,
        r.notifyEnabled,
      ]
        .map((cell) =>
          type === "csv" ? escapeCsvValue(cell) : String(cell ?? "")
        )
        .join(sep)
    );

    const content = [headers.join(sep), ...rowsData].join("\n");
    const mimeType =
      type === "excel"
        ? "application/vnd.ms-excel;charset=utf-8;"
        : "text/csv;charset=utf-8;";
    const extension = type === "excel" ? "xls" : "csv";

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `disease-configuration.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedbackMessage(
      `Downloaded ${type === "excel" ? "Excel (.xls)" : "CSV (.csv)"} file.`
    );
  };

  const handleExportPdf = () => {
    const blob = buildDiseaseReportPdfBlob(processedRows);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "disease-configuration.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedbackMessage("Downloaded PDF (.pdf) file.");
  };

  const startEntryIndex =
    processedRows.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endEntryIndex = Math.min(safePage * pageSize, processedRows.length);

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="disease-configuration-title"
      >
        <h1 id="disease-configuration-title" className={styles.heading}>
          Disease Configuration
        </h1>

        <div className={styles.topActionsRow}>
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
            onClick={handleOpenAddModal}
          >
            <span aria-hidden="true">+</span>
            <span>Add new disease</span>
          </button>
        </div>

        {feedbackMessage && (
          <div className={styles.feedbackBanner} role="status">
            <span>{feedbackMessage}</span>
            <button
              type="button"
              className={styles.feedbackCloseBtn}
              onClick={() => setFeedbackMessage("")}
              aria-label="Dismiss message"
            >
              &times;
            </button>
          </div>
        )}

        {!isTableVisible ? (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Id</th>
                  <th scope="col">Created By</th>
                  <th scope="col">Created Date</th>
                  <th scope="col">Disease name</th>
                  <th scope="col">Category</th>
                  <th scope="col">Notifiy Enabled</th>
                </tr>
              </thead>
              <tbody className={styles.emptyRowBody} />
            </table>
          </div>
        ) : (
          <div>
            <div className={styles.tableToolbar}>
              <div className={styles.exportButtonsGroup}>
                <button
                  type="button"
                  className={styles.exportBtn}
                  onClick={handleCopyTable}
                >
                  Copy
                </button>
                <button
                  type="button"
                  className={styles.exportBtn}
                  onClick={() => handleExportCsvOrExcel("csv")}
                >
                  CSV
                </button>
                <button
                  type="button"
                  className={styles.exportBtn}
                  onClick={() => handleExportCsvOrExcel("excel")}
                >
                  Excel
                </button>
                <button
                  type="button"
                  className={styles.exportBtn}
                  onClick={handleExportPdf}
                >
                  PDF
                </button>
              </div>

              <div className={styles.searchBoxWrapper}>
                <label
                  htmlFor="disease-table-search"
                  className={styles.searchLabel}
                >
                  Search:
                </label>
                <input
                  id="disease-table-search"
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

            <div className={styles.dataTableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">
                      Id
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "id" ? styles.sortBtnActive : ""
                        }`}
                        onClick={() => handleSortColumn("id")}
                        aria-label="Sort by Id"
                      >
                        {getSortSymbol("id")}
                      </button>
                    </th>
                    <th scope="col">
                      Created By
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "createdBy"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("createdBy")}
                        aria-label="Sort by Created By"
                      >
                        {getSortSymbol("createdBy")}
                      </button>
                    </th>
                    <th scope="col">
                      Created Date
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "createdDate"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("createdDate")}
                        aria-label="Sort by Created Date"
                      >
                        {getSortSymbol("createdDate")}
                      </button>
                    </th>
                    <th scope="col">
                      Disease name
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "diseaseName"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("diseaseName")}
                        aria-label="Sort by Disease name"
                      >
                        {getSortSymbol("diseaseName")}
                      </button>
                    </th>
                    <th scope="col">
                      Category
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "category"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("category")}
                        aria-label="Sort by Category"
                      >
                        {getSortSymbol("category")}
                      </button>
                    </th>
                    <th scope="col">
                      Notifiy Enabled
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "notifyEnabled"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("notifyEnabled")}
                        aria-label="Sort by Notifiy Enabled"
                      >
                        {getSortSymbol("notifyEnabled")}
                      </button>
                    </th>
                    <th scope="col" aria-label="Delete action" />
                  </tr>
                </thead>
                <tbody>
                  {paginatedRows.length === 0 ? (
                    <tr>
                      <td colSpan={7}>No matching entries found</td>
                    </tr>
                  ) : (
                    paginatedRows.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.createdBy}</td>
                        <td>{row.createdDate}</td>
                        <td>{row.diseaseName}</td>
                        <td>{row.category}</td>
                        <td>{row.notifyEnabled}</td>
                        <td>
                          <button
                            type="button"
                            className={styles.deleteIconBtn}
                            onClick={() => setRowToDelete(row)}
                            aria-label={`Delete ${row.diseaseName}`}
                            title="Delete"
                          >
                            <svg
                              width="15"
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
              </table>
            </div>

            <div className={styles.tableFooter}>
              <div>
                Showing {startEntryIndex} to {endEntryIndex} of{" "}
                {processedRows.length} entries
              </div>

              <div className={styles.paginationControls}>
                <button
                  type="button"
                  className={styles.pageNavBtn}
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      className={`${styles.pageNumberBtn} ${
                        safePage === pageNum ? styles.pageNumberBtnActive : ""
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  )
                )}

                <button
                  type="button"
                  className={styles.pageNavBtn}
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                >
                  Next
                </button>
              </div>
            </div>

            <div className={styles.horizontalScrollBar} aria-hidden="true">
              <span>◀</span>
              <div className={styles.horizontalScrollThumb} />
              <span>▶</span>
            </div>
          </div>
        )}
      </section>

      {/* Add New Disease Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-new-disease-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="add-new-disease-title" className={styles.modalTitle}>
                Add New Disease
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={handleCloseAddModal}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitAddDisease}>
              <div className={styles.modalBody}>
                <div className={styles.detailsBox}>
                  <h3 className={styles.detailsHeading}>Disease Details</h3>

                  <div className={styles.diseaseFormGrid}>
                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="disease-name-input"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Disease Name
                      </label>
                      <input
                        id="disease-name-input"
                        type="text"
                        className={styles.boxInput}
                        value={diseaseName}
                        onChange={(e) => setDiseaseName(e.target.value)}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="disease-category-select"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Disease Category
                      </label>
                      <select
                        id="disease-category-select"
                        className={styles.graySelect}
                        value={diseaseCategory}
                        onChange={(e) => setDiseaseCategory(e.target.value)}
                      >
                        <option value="">choose one of the following</option>
                        {CATEGORY_OPTIONS.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="enable-notification-select"
                        className={styles.label}
                      >
                        Enable Notification
                      </label>
                      <select
                        id="enable-notification-select"
                        className={styles.graySelect}
                        value={enableNotification}
                        onChange={(e) => setEnableNotification(e.target.value)}
                      >
                        {NOTIFY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button type="submit" className={styles.submitBtn}>
                  Submit
                </button>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={handleCloseAddModal}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Terminate Entry Confirmation Modal */}
      {rowToDelete && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terminate-entry-title"
        >
          <div className={styles.terminateDialog}>
            <div className={styles.modalHeader}>
              <h2 id="terminate-entry-title" className={styles.terminateTitle}>
                Terminate entry
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={() => setRowToDelete(null)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className={styles.terminateBody}>
              Are you sure do you want to remove item from the system?
            </div>

            <div className={styles.terminateFooter}>
              <button
                type="button"
                className={styles.yesBtn}
                onClick={handleConfirmTerminate}
              >
                Yes
              </button>
              <button
                type="button"
                className={styles.noBtn}
                onClick={() => setRowToDelete(null)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Successfully Removed Modal */}
      {isRemovedModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="removed-alert-title"
        >
          <div className={styles.removedAlertBox}>
            <div className={styles.removedCheckCircle} aria-hidden="true">
              ✓
            </div>
            <h2 id="removed-alert-title" className={styles.removedHeading}>
              Successfully removed.
            </h2>
            <p className={styles.removedSubtext}>
              Data has been removed successfully
            </p>
            <button
              type="button"
              className={styles.removedOkBtn}
              onClick={() => setIsRemovedModalOpen(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}