"use client";

import React, { useMemo, useState } from "react";
import styles from "./CollectingCompanyConfiguration.module.css";

const INITIAL_COMPANY_ROWS = [
  {
    id: 11,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "8/1/2021 8:18:58 PM",
    company: "Nestlé Lanka PLC",
  },
  {
    id: 12,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "8/1/2021 8:19:17 PM",
    company: "MILCO Private Limited",
  },
  {
    id: 13,
    createdBy: "901920664V-MR. SANDUN",
    createdDate: "8/1/2021 8:20:29 PM",
    company: "Pelwatte Dairy Industries Ltd",
  },
  {
    id: 15,
    createdBy: "641882224V-KARUNARATHNA",
    createdDate: "1/2/2024 2:50:21 PM",
    company: "Chello",
  },
  {
    id: 16,
    createdBy: "641882224V-KARUNARATHNA",
    createdDate: "1/2/2024 2:50:42 PM",
    company: "Cargils",
  },
  {
    id: 19,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "11/21/2024 12:40:10 PM",
    company: "CIC",
  },
  {
    id: 20,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "11/21/2024 12:40:26 PM",
    company: "Rich Life",
  },
  {
    id: 22,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "11/21/2024 12:42:50 PM",
    company: "Himali pvt Ltd",
  },
  {
    id: 23,
    createdBy: "197552201716-RAJAPAKSHA",
    createdDate: "2/3/2025 1:48:36 PM",
    company: "Parakum Co operative society Polonnaruwa",
  },
];

const INITIAL_HISTORY_RECORDS = [
  {
    historyId: 6,
    companyKey: "MILCO Private Limited",
    status: "terminated",
    createdDateTime: "7/19/2021 10:51:13 AM",
    createdByUser: "901920664V-MR. SANDUN",
    companyName: "Milco",
    terminatedDateTime: "8/1/2021 8:19:17 PM",
    terminatedByUser: "901920664V-MR. SANDUN",
  },
  {
    historyId: 12,
    companyKey: "MILCO Private Limited",
    status: "active",
    createdDateTime: "8/1/2021 8:19:17 PM",
    createdByUser: "901920664V-MR. SANDUN",
    companyName: "MILCO Private Limited",
    terminatedDateTime: "",
    terminatedByUser: "",
  },
];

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

function buildCompanyReportPdfBlob(rows) {
  const lines = [
    "Company Configuration",
    "Id | Created By | Created Date | Company",
    ...rows.map(
      (r) => `${r.id} | ${r.createdBy} | ${r.createdDate} | ${r.company}`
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

export default function CollectingCompanyConfigurationPage() {
  const [rows, setRows] = useState(INITIAL_COMPANY_ROWS);
  const [historyRecords, setHistoryRecords] = useState(
    INITIAL_HISTORY_RECORDS
  );
  const [isTableVisible, setIsTableVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Add New Collecting Company Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState("");

  // Update Status Modal state
  const [rowToUpdate, setRowToUpdate] = useState(null);
  const [updateCompanyName, setUpdateCompanyName] = useState("");
  const [updateRemarks, setUpdateRemarks] = useState("");

  // Terminate Entry Confirmation & Successfully Removed Modals
  const [rowToDelete, setRowToDelete] = useState(null);
  const [isRemovedModalOpen, setIsRemovedModalOpen] = useState(false);

  // History Modal state
  const [historyRow, setHistoryRow] = useState(null);

  // Feedback message (Copy / Export / Add / Update)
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
            r.company.toLowerCase().includes(q)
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
    setCompanyName("");
    setIsAddModalOpen(true);
  };

  const handleSubmitAddCompany = (e) => {
    e.preventDefault();
    const trimmedName = companyName.trim() || "New Collecting Company";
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
      createdBy: "901920664V-MR. SANDUN",
      createdDate: formattedDate,
      company: trimmedName,
    };

    setRows((prev) => [...prev, newEntry]);
    setIsTableVisible(true);
    setIsAddModalOpen(false);
    setFeedbackMessage(`"${trimmedName}" added to Company Configuration.`);
  };

  const handleOpenUpdateModal = (row) => {
    setRowToUpdate(row);
    setUpdateCompanyName(row.company);
    setUpdateRemarks("");
  };

  const handleSubmitUpdateStatus = (e) => {
    e.preventDefault();
    if (!rowToUpdate) return;
    const trimmedName = updateCompanyName.trim() || rowToUpdate.company;
    const previousName = rowToUpdate.company;

    const now = new Date();
    const formattedDate = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()} ${now.toLocaleTimeString(
      "en-US"
    )}`;

    setRows((prev) =>
      prev.map((item) =>
        item.id === rowToUpdate.id ? { ...item, company: trimmedName } : item
      )
    );

    const nextHistoryId =
      historyRecords.length > 0
        ? Math.max(...historyRecords.map((h) => Number(h.historyId) || 0)) + 1
        : 1;

    setHistoryRecords((prev) => [
      ...prev.map((h) =>
        h.companyKey === previousName || h.companyKey === trimmedName
          ? {
              ...h,
              status: "terminated",
              terminatedDateTime: formattedDate,
              terminatedByUser: "901920664V-MR. SANDUN",
            }
          : h
      ),
      {
        historyId: nextHistoryId,
        companyKey: trimmedName,
        status: "active",
        createdDateTime: formattedDate,
        createdByUser: "901920664V-MR. SANDUN",
        companyName: trimmedName,
        terminatedDateTime: "",
        terminatedByUser: "",
      },
    ]);

    setRowToUpdate(null);
    setFeedbackMessage(`Updated company status for "${trimmedName}".`);
  };

  const handleConfirmTerminate = () => {
    if (!rowToDelete) return;
    setRows((prev) => prev.filter((item) => item.id !== rowToDelete.id));
    setRowToDelete(null);
    setIsRemovedModalOpen(true);
  };

  const selectedRowHistory = useMemo(() => {
    if (!historyRow) return [];
    const matches = historyRecords.filter(
      (h) =>
        h.companyKey.toLowerCase() === historyRow.company.toLowerCase() ||
        h.companyName.toLowerCase() === historyRow.company.toLowerCase()
    );
    if (matches.length > 0) return matches;

    return [
      {
        historyId: historyRow.id,
        companyKey: historyRow.company,
        status: "active",
        createdDateTime: historyRow.createdDate,
        createdByUser: historyRow.createdBy,
        companyName: historyRow.company,
        terminatedDateTime: "",
        terminatedByUser: "",
      },
    ];
  }, [historyRow, historyRecords]);

  const handleCopyTable = async () => {
    const headers = ["Id", "Created By", "Created Date", "Company"];
    const lines = [
      headers.join("\t"),
      ...processedRows.map((r) =>
        [r.id, r.createdBy, r.createdDate, r.company].join("\t")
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
    const headers = ["Id", "Created By", "Created Date", "Company"];
    const sep = type === "excel" ? "\t" : ",";
    const rowsData = processedRows.map((r) =>
      [r.id, r.createdBy, r.createdDate, r.company]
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
    link.download = `collecting-companies.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedbackMessage(
      `Downloaded ${type === "excel" ? "Excel (.xls)" : "CSV (.csv)"} file.`
    );
  };

  const handleExportPdf = () => {
    const blob = buildCompanyReportPdfBlob(processedRows);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "collecting-companies.pdf";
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
        aria-labelledby="company-configuration-title"
      >
        <h1 id="company-configuration-title" className={styles.heading}>
          Company Configuration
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
            Add new collecting company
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
                  <th scope="col">Company</th>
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
                  htmlFor="company-table-search"
                  className={styles.searchLabel}
                >
                  Search:
                </label>
                <input
                  id="company-table-search"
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
                      Company
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "company" ? styles.sortBtnActive : ""
                        }`}
                        onClick={() => handleSortColumn("company")}
                        aria-label="Sort by Company"
                      >
                        {getSortSymbol("company")}
                      </button>
                    </th>
                    <th scope="col" aria-label="Update status">
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => handleSortColumn("id")}
                        aria-label="Sort rows"
                      >
                        ▲
                      </button>
                    </th>
                    <th scope="col" aria-label="Delete action">
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => handleSortColumn("id")}
                        aria-label="Sort rows"
                      >
                        ▲
                      </button>
                    </th>
                    <th scope="col" aria-label="History action">
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => handleSortColumn("id")}
                        aria-label="Sort rows"
                      >
                        ▲
                      </button>
                    </th>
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
                        <td>{row.company}</td>
                        <td>
                          <button
                            type="button"
                            className={styles.updateIconBtn}
                            onClick={() => handleOpenUpdateModal(row)}
                            aria-label={`Update ${row.company}`}
                            title="Update Status"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="17 1 21 5 17 9" />
                              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                              <polyline points="7 23 3 19 7 15" />
                              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                            </svg>
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            className={styles.deleteIconBtn}
                            onClick={() => setRowToDelete(row)}
                            aria-label={`Delete ${row.company}`}
                            title="Terminate"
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
                        <td>
                          <button
                            type="button"
                            className={styles.historyIconBtn}
                            onClick={() => setHistoryRow(row)}
                            aria-label={`History for ${row.company}`}
                            title="History"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                              <path d="M3 3v5h5" />
                              <path d="M12 7v5l4 2" />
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

      {/* Add New Collecting Company Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-collecting-company-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2
                id="add-collecting-company-title"
                className={styles.modalTitle}
              >
                Add New Collecting Company
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitAddCompany}>
              <div className={styles.modalBody}>
                <div className={styles.detailsBox}>
                  <h3 className={styles.detailsHeading}>
                    Collecting Company Details
                  </h3>

                  <div className={styles.addCompanyFormGrid}>
                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="collecting-company-name"
                        className={styles.label}
                      >
                        <span className={styles.requiredStar}>*</span>
                        Company Name
                      </label>
                      <input
                        id="collecting-company-name"
                        type="text"
                        className={styles.boxInput}
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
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
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {rowToUpdate && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-status-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="update-status-title" className={styles.modalTitle}>
                Update Status
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={() => setRowToUpdate(null)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitUpdateStatus}>
              <div className={styles.modalBody}>
                <div className={styles.detailsBox}>
                  <h3 className={styles.detailsHeading}>
                    Update Element Status
                  </h3>

                  <div className={styles.updateStatusFormGrid}>
                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="update-company-name"
                        className={styles.label}
                      >
                        Company Name
                      </label>
                      <input
                        id="update-company-name"
                        type="text"
                        className={styles.boxInput}
                        value={updateCompanyName}
                        onChange={(e) => setUpdateCompanyName(e.target.value)}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="update-company-remarks"
                        className={styles.label}
                      >
                        Remarks
                      </label>
                      <textarea
                        id="update-company-remarks"
                        className={styles.remarksTextarea}
                        value={updateRemarks}
                        onChange={(e) => setUpdateRemarks(e.target.value)}
                      />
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
                  onClick={() => setRowToUpdate(null)}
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
          aria-labelledby="terminate-company-title"
        >
          <div className={styles.terminateDialog}>
            <div className={styles.modalHeader}>
              <h2 id="terminate-company-title" className={styles.terminateTitle}>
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
              Are you sure do you want to remove{" "}
              <strong>{rowToDelete.company}</strong> from the system
            </div>

            <div className={styles.terminateFooter}>
              <button
                type="button"
                className={styles.noBtn}
                onClick={() => setRowToDelete(null)}
              >
                No
              </button>
              <button
                type="button"
                className={styles.yesBtn}
                onClick={handleConfirmTerminate}
              >
                Yes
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
          aria-labelledby="company-removed-title"
        >
          <div className={styles.removedAlertBox}>
            <div className={styles.removedCheckCircle} aria-hidden="true">
              ✓
            </div>
            <h2 id="company-removed-title" className={styles.removedHeading}>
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

      {/* History Modal */}
      {historyRow && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="company-history-title"
        >
          <div className={styles.historyDialog}>
            <div className={styles.modalHeader}>
              <h2 id="company-history-title" className={styles.modalTitle}>
                History
              </h2>
              <button
                type="button"
                className={styles.closeIconBtn}
                onClick={() => setHistoryRow(null)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.historyTableWrapper}>
                <table className={styles.historyTable}>
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Created date and time</th>
                      <th scope="col">Created by user</th>
                      <th scope="col">Company Name</th>
                      <th scope="col">Terminated date and time</th>
                      <th scope="col">Terminated by user</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedRowHistory.map((rec) => (
                      <tr key={rec.historyId}>
                        <td>
                          <span
                            className={
                              rec.status === "terminated"
                                ? styles.badgeTerminated
                                : styles.badgeActive
                            }
                          >
                            {rec.historyId}
                          </span>
                        </td>
                        <td>{rec.createdDateTime}</td>
                        <td>{rec.createdByUser}</td>
                        <td>{rec.companyName}</td>
                        <td>{rec.terminatedDateTime}</td>
                        <td>{rec.terminatedByUser}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={styles.historyFooter}>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={() => setHistoryRow(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}