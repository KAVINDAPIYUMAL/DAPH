"use client";

import React, { useMemo, useState } from "react";
import DrugsSelect from "@/components/DrugsSelect";
import styles from "./DrugsConfiguration.module.css";

const INITIAL_DRUG_PRICE_ROWS = [
  {
    id: 1,
    drugName: "Oxytetracycline 20%",
    unitPrice: "15.00",
  },
  {
    id: 2,
    drugName: "Ivermectin 1%",
    unitPrice: "28.50",
  },
  {
    id: 3,
    drugName: "Penicillin G Procaine",
    unitPrice: "12.00",
  },
  {
    id: 4,
    drugName: "Meloxicam Injection",
    unitPrice: "22.00",
  },
  {
    id: 5,
    drugName: "Albendazole 10%",
    unitPrice: "10.50",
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

function buildDrugsReportPdfBlob(rows) {
  const lines = [
    "Drugs Configuration",
    "Id | Drug Name | Unit(ml) Price",
    ...rows.map((r) => `${r.id} | ${r.drugName} | ${r.unitPrice}`),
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

export default function DrugsConfigurationPage() {
  const [rows, setRows] = useState(INITIAL_DRUG_PRICE_ROWS);
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [isTableVisible, setIsTableVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Add Drug Unit Price Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalSelectedDrugs, setModalSelectedDrugs] = useState([]);
  const [unitPrice, setUnitPrice] = useState("");

  // Terminate Entry Confirmation & Successfully Removed Modals
  const [rowToDelete, setRowToDelete] = useState(null);
  const [isRemovedModalOpen, setIsRemovedModalOpen] = useState(false);

  // Feedback message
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
    const filtered = rows.filter((r) => {
      const matchesDrug =
        selectedDrugs.length === 0 ||
        selectedDrugs.some(
          (selected) => selected.toLowerCase() === r.drugName.toLowerCase()
        );
      const matchesSearch =
        !q ||
        String(r.id).toLowerCase().includes(q) ||
        r.drugName.toLowerCase().includes(q) ||
        String(r.unitPrice).toLowerCase().includes(q);
      return matchesDrug && matchesSearch;
    });

    if (!sortConfig.key) return filtered;

    const sorted = [...filtered].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];

      if (sortConfig.key === "id" || sortConfig.key === "unitPrice") {
        return Number(valA) - Number(valB);
      }
      return String(valA ?? "").localeCompare(String(valB ?? ""), undefined, {
        sensitivity: "base",
      });
    });

    return sortConfig.direction === "asc" ? sorted : sorted.reverse();
  }, [rows, selectedDrugs, searchQuery, sortConfig]);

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
    setModalSelectedDrugs(selectedDrugs);
    setUnitPrice("");
    setIsAddModalOpen(true);
  };

  const handleSubmitAddDrugPrice = (e) => {
    e.preventDefault();
    const resolvedName =
      modalSelectedDrugs.length > 0
        ? modalSelectedDrugs.join(", ")
        : "Oxytetracycline 20%";
    const parsedPrice = Number(unitPrice);
    const resolvedPrice =
      Number.isFinite(parsedPrice) && unitPrice.trim() !== ""
        ? parsedPrice.toFixed(2)
        : "0.00";

    const nextId =
      rows.length > 0
        ? Math.max(...rows.map((item) => Number(item.id) || 0)) + 1
        : 1;

    const newEntry = {
      id: nextId,
      drugName: resolvedName,
      unitPrice: resolvedPrice,
    };

    setRows((prev) => [...prev, newEntry]);
    setIsTableVisible(true);
    setIsAddModalOpen(false);
    setFeedbackMessage(
      `Added unit price (${resolvedPrice}) for "${resolvedName}".`
    );
  };

  const handleConfirmTerminate = () => {
    if (!rowToDelete) return;
    setRows((prev) => prev.filter((item) => item.id !== rowToDelete.id));
    setRowToDelete(null);
    setIsRemovedModalOpen(true);
  };

  const handleCopyTable = async () => {
    const headers = ["Id", "Drug Name", "Unit(ml) Price"];
    const lines = [
      headers.join("\t"),
      ...processedRows.map((r) => [r.id, r.drugName, r.unitPrice].join("\t")),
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
    const headers = ["Id", "Drug Name", "Unit(ml) Price"];
    const sep = type === "excel" ? "\t" : ",";
    const rowsData = processedRows.map((r) =>
      [r.id, r.drugName, r.unitPrice]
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
    link.download = `drugs-configuration.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedbackMessage(
      `Downloaded ${type === "excel" ? "Excel (.xls)" : "CSV (.csv)"} file.`
    );
  };

  const handleExportPdf = () => {
    const blob = buildDrugsReportPdfBlob(processedRows);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "drugs-configuration.pdf";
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
        aria-labelledby="drugs-configuration-title"
      >
        <h1 id="drugs-configuration-title" className={styles.heading}>
          Drugs Configuration
        </h1>

        <div className={styles.filterActionsRow}>
          <div className={styles.drugFieldGroup}>
            <span className={styles.drugLabel}>Drugs</span>
            <div className={styles.drugSelectWrapper}>
              <DrugsSelect
                id="drugs-filter-select"
                label=""
                value={selectedDrugs}
                onChange={(next) => {
                  setSelectedDrugs(next);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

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
            Add Drug Unit Price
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
                  <th scope="col">Drug Name</th>
                  <th scope="col">Unit(ml) Price</th>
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
                  htmlFor="drugs-table-search"
                  className={styles.searchLabel}
                >
                  Search:
                </label>
                <input
                  id="drugs-table-search"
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
                      Drug Name
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "drugName"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("drugName")}
                        aria-label="Sort by Drug Name"
                      >
                        {getSortSymbol("drugName")}
                      </button>
                    </th>
                    <th scope="col">
                      Unit(ml) Price
                      <button
                        type="button"
                        className={`${styles.sortBtn} ${
                          sortConfig.key === "unitPrice"
                            ? styles.sortBtnActive
                            : ""
                        }`}
                        onClick={() => handleSortColumn("unitPrice")}
                        aria-label="Sort by Unit(ml) Price"
                      >
                        {getSortSymbol("unitPrice")}
                      </button>
                    </th>
                    <th scope="col" aria-label="Delete action" />
                  </tr>
                </thead>
                <tbody>
                  {paginatedRows.length === 0 ? (
                    <tr>
                      <td colSpan={4}>No matching entries found</td>
                    </tr>
                  ) : (
                    paginatedRows.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.drugName}</td>
                        <td>{row.unitPrice}</td>
                        <td>
                          <button
                            type="button"
                            className={styles.deleteIconBtn}
                            onClick={() => setRowToDelete(row)}
                            aria-label={`Delete ${row.drugName}`}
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

      {/* Add Drug Unit Price Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-drug-unit-price-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2
                id="add-drug-unit-price-title"
                className={styles.modalTitle}
              >
                Add Drug Unit Price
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

            <form onSubmit={handleSubmitAddDrugPrice}>
              <div className={styles.modalBody}>
                <div className={styles.detailsBox}>
                  <h3 className={styles.detailsHeading}>Drug Unit Price Details</h3>

                  <div className={styles.addDrugFormGrid}>
                    <div className={styles.fieldGroup}>
                      <span className={styles.label}>
                        <span className={styles.requiredStar}>*</span>
                        Drug Name
                      </span>
                      <div className={styles.drugSelectWrapper}>
                        <DrugsSelect
                          id="modal-drug-select"
                          label=""
                          value={modalSelectedDrugs}
                          onChange={setModalSelectedDrugs}
                        />
                      </div>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="drug-unit-price" className={styles.label}>
                        <span className={styles.requiredStar}>*</span>
                        Unit(ml) Price
                      </label>
                      <input
                        id="drug-unit-price"
                        type="text"
                        className={styles.boxInput}
                        value={unitPrice}
                        onChange={(e) => setUnitPrice(e.target.value)}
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

      {/* Terminate Entry Confirmation Modal */}
      {rowToDelete && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terminate-drug-title"
        >
          <div className={styles.terminateDialog}>
            <div className={styles.modalHeader}>
              <h2 id="terminate-drug-title" className={styles.terminateTitle}>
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
              <strong>{rowToDelete.drugName}</strong> from the system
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
          aria-labelledby="drug-removed-title"
        >
          <div className={styles.removedAlertBox}>
            <div className={styles.removedCheckCircle} aria-hidden="true">
              ✓
            </div>
            <h2 id="drug-removed-title" className={styles.removedHeading}>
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