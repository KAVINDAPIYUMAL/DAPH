"use client";

import { useState, useMemo } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import DataTable from "@/components/DataTable";
import styles from "./confirm-request-claims.module.css";

// TODO (Backend/API): Replace test options & claim records with ASP.NET Core GET endpoints
const ACCOUNT_TYPE_OPTIONS = [
  { value: "CAPEX BUDGET", label: "CAPEX BUDGET" },
  { value: "OPEX BUDGET", label: "OPEX BUDGET" },
  {
    value: "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
    label: "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
  },
  {
    value: "DEPOSIT PAYMENT - TENDER DEPOSIT",
    label: "DEPOSIT PAYMENT - TENDER DEPOSIT",
  },
  {
    value: "DEPOSIT PAYMENT - OTHER",
    label: "DEPOSIT PAYMENT - OTHER",
  },
  {
    value: "COMMERCIAL ADVANCE PAYMENT",
    label: "COMMERCIAL ADVANCE PAYMENT",
  },
  {
    value: "PUBLIC ADVANCE B PAYMENT",
    label: "PUBLIC ADVANCE B PAYMENT",
  },
  { value: "TEMPORARY PAYMENT", label: "TEMPORARY PAYMENT" },
];

const CASH_BOOK_TYPE_OPTIONS = [
  { value: "MAIN CASH BOOK", label: "MAIN CASH BOOK" },
  { value: "IMPREST CASH BOOK", label: "IMPREST CASH BOOK" },
  { value: "DEPOSIT CASH BOOK", label: "DEPOSIT CASH BOOK" },
];

const SUB_VOTE_OPTIONS = [
  { value: "SV-01", label: "01 - Administration & Support Services" },
  { value: "SV-02", label: "02 - Livestock Production & Health" },
];

const ACCOUNT_CATEGORY_OPTIONS = [
  { value: "AC-01", label: "Capital Expenditure" },
  { value: "AC-02", label: "Recurrent Expenditure" },
  { value: "AC-03", label: "Deposits & Advances" },
];

const VS_OFFICE_OPTIONS = [
  { value: "KAHATAGASDIGILIYA", label: "KAHATAGASDIGILIYA" },
  { value: "WELIKANDA", label: "WELIKANDA" },
  { value: "KANDY CENTRAL", label: "KANDY CENTRAL" },
];

const PAYMENT_TYPE_OPTIONS = [
  { value: "CASH", label: "CASH" },
  { value: "CHEQUE", label: "CHEQUE" },
  { value: "BANK TRANSFER", label: "BANK TRANSFER" },
];

const TEST_CLAIM_ROWS = [
  {
    id: 101,
    budgetYear: "2026",
    accountType: "DEPOSIT PAYMENT - OTHER",
    requestReference: "DCR/2026/001",
    amount: "45,000.00",
    requestedBy: "901920664V-MR. SANDUN",
    payeeName: "L.D.M. Chandralatha",
    location: "KAHATAGASDIGILIYA",
  },
  {
    id: 102,
    budgetYear: "2026",
    accountType: "CAPEX BUDGET",
    requestReference: "CAP/2026/014",
    amount: "185,000.00",
    requestedBy: "901920664V-MR. SANDUN",
    payeeName: "Nuwara Dairy Farm",
    location: "KANDY CENTRAL",
  },
];

export default function ConfirmRequestClaimsPage() {
  const [budgetYear, setBudgetYear] = useState("2026");
  const [accountType, setAccountType] = useState("");
  const [cashBookType, setCashBookType] = useState("");
  const [subVote, setSubVote] = useState("");
  const [accountCategory, setAccountCategory] = useState("");
  const [vsOffice, setVsOffice] = useState("");

  const [claims, setClaims] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [voucherNumber, setVoucherNumber] = useState("");
  const [chequeNumber, setChequeNumber] = useState("");
  const [paymentType, setPaymentType] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const isDepositOther = accountType === "DEPOSIT PAYMENT - OTHER";

  const handleAccountTypeChange = (nextType) => {
    setAccountType(nextType);
    setStatusMessage("");
    if (nextType === "DEPOSIT PAYMENT - OTHER") {
      setPaymentType("CASH");
    } else {
      setCashBookType("");
      setPaymentType("");
    }
  };

  const handleFilterSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");

    // Structured filter criteria ready for ASP.NET Core Web API / PostgreSQL query
    const filterPayload = {
      budgetYear: budgetYear.trim(),
      accountType: accountType || null,
      cashBookType: isDepositOther ? cashBookType || null : null,
      subVote: subVote || null,
      accountCategory: accountCategory || null,
      vsOffice: vsOffice || null,
    };

    // TODO (Backend/API): Replace filter below with fetch('/api/request-claims/confirm-list', ...)
    const filtered = TEST_CLAIM_ROWS.filter((item) => {
      if (
        filterPayload.budgetYear &&
        item.budgetYear !== filterPayload.budgetYear
      ) {
        return false;
      }
      if (
        filterPayload.accountType &&
        item.accountType !== filterPayload.accountType
      ) {
        return false;
      }
      if (filterPayload.vsOffice && item.location !== filterPayload.vsOffice) {
        return false;
      }
      return true;
    });

    setClaims(filtered);
    setSelectedIds([]);
  };

  const toggleRowSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (claims.length === 0) return;
    if (selectedIds.length === claims.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(claims.map((row) => row.id));
    }
  };

  const handleExcelExport = () => {
    const headers = [
      "Request Reference",
      "Amount",
      "Requested By",
      "Payee Name",
      "Location",
    ];
    const rowsHtml = claims
      .map(
        (r) =>
          `<tr><td>${r.requestReference}</td><td>${r.amount}</td><td>${r.requestedBy}</td><td>${r.payeeName}</td><td>${r.location}</td></tr>`,
      )
      .join("");
    const xlsContent = `<html><head><meta charset="UTF-8" /></head><body><table><tr>${headers
      .map((h) => `<th>${h}</th>`)
      .join("")}</tr>${rowsHtml}</table></body></html>`;

    const blob = new Blob([xlsContent], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "confirm-request-claims.xls";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleConfirmSubmit = async (e) => {
    e.preventDefault();

    // Structured confirmation payload ready for ASP.NET Core Web API / PostgreSQL update
    const confirmPayload = {
      claimIds: selectedIds,
      voucherNumber: voucherNumber.trim(),
      chequeNumber: chequeNumber.trim(),
      paymentType: paymentType || null,
    };

    // TODO (Backend/API): POST confirmPayload to ASP.NET Core confirmation endpoint
    setStatusMessage(
      `Prepared confirmation for ${confirmPayload.claimIds.length} selected claim(s) (Payment Type: ${
        confirmPayload.paymentType || "None"
      }).`,
    );
  };

  const claimColumns = useMemo(
    () => [
      { key: "requestReference", label: "Request Reference" },
      { key: "amount", label: "Amount" },
      { key: "requestedBy", label: "Requested By" },
      { key: "payeeName", label: "Payee Name" },
      { key: "location", label: "Location" },
      {
        key: "select",
        label: (
          <input
            type="checkbox"
            aria-label="Select all request claims"
            checked={claims.length > 0 && selectedIds.length === claims.length}
            onChange={toggleSelectAll}
            className={styles.rowCheckbox}
          />
        ),
        render: (row) => (
          <input
            type="checkbox"
            aria-label={`Select ${row.requestReference}`}
            checked={selectedIds.includes(row.id)}
            onChange={() => toggleRowSelection(row.id)}
            className={styles.rowCheckbox}
          />
        ),
      },
    ],
    [claims.length, selectedIds],
  );

  return (
    <div className={styles.pageStack}>
      {/* Top Filter Card */}
      <div className={styles.sectionCard}>
        <PageHeader title="Confirm Request Claims" />

        <form onSubmit={handleFilterSubmit} className={styles.filterForm}>
          {!isDepositOther ? (
            <>
              <div className={styles.threeColRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="confirmBudgetYear" className={styles.label}>
                    Budget Year
                  </label>
                  <input
                    id="confirmBudgetYear"
                    type="text"
                    value={budgetYear}
                    onChange={(e) => setBudgetYear(e.target.value)}
                    className={`${styles.input} ${styles.grayInput}`}
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmAccountTypes"
                    label="Account Types"
                    options={ACCOUNT_TYPE_OPTIONS}
                    value={accountType}
                    onChange={handleAccountTypeChange}
                    placeholder="Nothing Selected"
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmSubVote"
                    label="Sub Vote"
                    options={SUB_VOTE_OPTIONS}
                    value={subVote}
                    onChange={setSubVote}
                    placeholder="Nothing Selected"
                  />
                </div>
              </div>

              <div className={styles.defaultSecondRow}>
                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmAccountCategory"
                    label="Account Category"
                    options={ACCOUNT_CATEGORY_OPTIONS}
                    value={accountCategory}
                    onChange={setAccountCategory}
                    placeholder="Nothing Selected"
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmVsOffice"
                    label="VS Office"
                    options={VS_OFFICE_OPTIONS}
                    value={vsOffice}
                    onChange={setVsOffice}
                    placeholder="Nothing selected"
                  />
                </div>

                <div className={styles.submitAlign}>
                  <ActionButton
                    type="submit"
                    variant="maroon"
                    fullWidth
                    className={styles.maroonSubmitBtn}
                  >
                    Submit
                  </ActionButton>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={styles.threeColRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="confirmBudgetYear" className={styles.label}>
                    Budget Year
                  </label>
                  <input
                    id="confirmBudgetYear"
                    type="text"
                    value={budgetYear}
                    onChange={(e) => setBudgetYear(e.target.value)}
                    className={`${styles.input} ${styles.grayInput}`}
                  />
                </div>

                <div className={styles.outlinedSelectWrap}>
                  <SearchableSelect
                    id="confirmAccountTypes"
                    label="Account Types"
                    options={ACCOUNT_TYPE_OPTIONS}
                    value={accountType}
                    onChange={handleAccountTypeChange}
                    placeholder="Nothing Selected"
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmCashBookType"
                    label="Cash Book Type"
                    options={CASH_BOOK_TYPE_OPTIONS}
                    value={cashBookType}
                    onChange={setCashBookType}
                    placeholder="Nothing Selected"
                  />
                </div>
              </div>

              <div className={styles.threeColRow}>
                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmSubVote"
                    label="Sub Vote"
                    options={SUB_VOTE_OPTIONS}
                    value={subVote}
                    onChange={setSubVote}
                    placeholder="Nothing Selected"
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmAccountCategory"
                    label="Account Category"
                    options={ACCOUNT_CATEGORY_OPTIONS}
                    value={accountCategory}
                    onChange={setAccountCategory}
                    placeholder="Nothing Selected"
                  />
                </div>

                <div className={styles.lightSelectWrap}>
                  <SearchableSelect
                    id="confirmVsOffice"
                    label="VS Office"
                    options={VS_OFFICE_OPTIONS}
                    value={vsOffice}
                    onChange={setVsOffice}
                    placeholder="Nothing selected"
                  />
                </div>
              </div>

              <div className={styles.depositSubmitRow}>
                <ActionButton
                  type="submit"
                  variant="maroon"
                  fullWidth
                  className={styles.maroonSubmitBtn}
                >
                  Submit
                </ActionButton>
              </div>
            </>
          )}
        </form>
      </div>

      {/* Middle Table Card */}
      <div className={styles.sectionCard}>
        <div className={styles.exportRow}>
          <ActionButton
            type="button"
            variant="teal"
            onClick={handleExcelExport}
            className={styles.excelExportBtn}
          >
            Excel Export
          </ActionButton>
        </div>

        <DataTable
          columns={claimColumns}
          data={claims}
          emptyMessage="No data available in table"
          pageSize={10}
          showExportButtons={false}
          showEntriesDropdown={true}
          alwaysShowControls={true}
          exportFileName="confirm-request-claims"
          pdfTitle="Department of Animal Production & Health - Confirm Request Claims"
        />
      </div>

      {/* Bottom Voucher / Payment Card */}
      <div className={styles.sectionCard}>
        <form
          onSubmit={handleConfirmSubmit}
          className={styles.bottomVoucherRow}
        >
          <div className={styles.fieldGroup}>
            <label htmlFor="voucherNumber" className={styles.label}>
              Voucher Number
            </label>
            <input
              id="voucherNumber"
              type="text"
              placeholder="value"
              value={voucherNumber}
              onChange={(e) => setVoucherNumber(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="chequeNumber" className={styles.label}>
              Cheque Number
            </label>
            <input
              id="chequeNumber"
              type="text"
              placeholder="value"
              value={chequeNumber}
              onChange={(e) => setChequeNumber(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="confirmPaymentType"
              label="Payment Type"
              options={PAYMENT_TYPE_OPTIONS}
              value={paymentType}
              onChange={setPaymentType}
              placeholder="Nothing Selected"
            />
          </div>

          <div className={styles.submitAlign}>
            <ActionButton
              type="submit"
              variant="primary"
              fullWidth
              className={styles.blueSubmitBtn}
            >
              Submit
            </ActionButton>
          </div>
        </form>

        {statusMessage && (
          <p className={styles.statusMessage}>{statusMessage}</p>
        )}
      </div>
    </div>
  );
}
