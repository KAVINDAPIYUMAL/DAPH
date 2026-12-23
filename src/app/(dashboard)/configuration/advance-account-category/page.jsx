"use client";

import { useState, useMemo, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import styles from "./advance-account-category.module.css";

// TODO (Backend/API): Replace seed commercial advance categories & history logs with ASP.NET Core GET endpoints
const TYPE_OPTIONS = [
  { value: "PAYMENT", label: "PAYMENT" },
  { value: "RECEIPT", label: "RECEIPT" },
];

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "ACTIVE" },
  { value: "INACTIVE", label: "INACTIVE" },
];

const INITIAL_CATEGORIES = [
  {
    id: 3,
    type: "PAYMENT",
    category: "WAGES FOR RAISING CHICKS",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:50:33 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 4,
    type: "RECEIPT",
    category: "WAGES FOR RAISING CHICKS",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:50:33 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 5,
    type: "PAYMENT",
    category: "ELECTRICITY TARIFF (GN 7811519801)",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:52:10 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 6,
    type: "RECEIPT",
    category: "ELECTRICITY TARIFF (GN 7811519801)",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:52:10 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 7,
    type: "PAYMENT",
    category: "ELECTRICITY TARIFF (GN 7807455802)",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:54:00 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 8,
    type: "RECEIPT",
    category: "ELECTRICITY TARIFF (GN 7807455802)",
    status: "ACTIVE",
    createdDateAndTime: "4/6/2021 11:54:00 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 9,
    type: "PAYMENT",
    category: "PURCHASE OF CHICKS",
    status: "ACTIVE",
    createdDateAndTime: "4/7/2021 09:15:20 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 10,
    type: "RECEIPT",
    category: "PURCHASE OF CHICKS",
    status: "ACTIVE",
    createdDateAndTime: "4/7/2021 09:15:20 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 11,
    type: "PAYMENT",
    category: "FOOD MILLS FOR CHICKENS",
    status: "ACTIVE",
    createdDateAndTime: "4/8/2021 10:05:45 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
  {
    id: 12,
    type: "RECEIPT",
    category: "FOOD MILLS FOR CHICKENS",
    status: "ACTIVE",
    createdDateAndTime: "4/8/2021 10:05:45 AM",
    createdByUser: "",
    terminatedDateAndTime: "",
    terminatedByUser: "",
  },
];

function formatCurrentDateTime() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${month}/${day}/${year} ${hours}:${minutes}:${seconds} ${ampm}`;
}

export default function AdvanceAccountCategoryPage() {
  const [entries, setEntries] = useState(INITIAL_CATEGORIES);
  const [statusFeedback, setStatusFeedback] = useState("");

  // Add / Update Account Category Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [formMode, setFormMode] = useState("add"); // "add" | "update"
  const [editingId, setEditingId] = useState(null);
  const [accountCategoryText, setAccountCategoryText] = useState("");
  const [typeValue, setTypeValue] = useState("PAYMENT");
  const [statusValue, setStatusValue] = useState("ACTIVE");

  // History Modal state
  const [historyRow, setHistoryRow] = useState(null);

  // Terminate Entry Modal state
  const [terminateRow, setTerminateRow] = useState(null);

  const openAddModal = () => {
    setFormMode("add");
    setEditingId(null);
    setAccountCategoryText("");
    setTypeValue("PAYMENT");
    setStatusValue("ACTIVE");
    setIsFormModalOpen(true);
  };

  const openUpdateModal = useCallback((row) => {
    setFormMode("update");
    setEditingId(row.id);
    setAccountCategoryText(row.category || "");
    setTypeValue(row.type || "PAYMENT");
    setStatusValue(row.status || "ACTIVE");
    setIsFormModalOpen(true);
  }, []);

  const openHistoryModal = useCallback((row) => {
    setHistoryRow(row);
  }, []);

  const openTerminateModal = useCallback((row) => {
    setTerminateRow(row);
  }, []);

  const handleSaveCategoryForm = (e) => {
    e.preventDefault();
    const trimmedCategory = accountCategoryText.trim().toUpperCase();
    if (!trimmedCategory) return;

    if (formMode === "update" && editingId !== null) {
      // TODO (Backend/API): PUT updated account category to ASP.NET Core / PostgreSQL endpoint
      setEntries((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                category: trimmedCategory,
                type: typeValue || "PAYMENT",
                status: statusValue || "ACTIVE",
              }
            : item,
        ),
      );
      setStatusFeedback(`Updated account category #${editingId}.`);
    } else {
      // TODO (Backend/API): POST new account category to ASP.NET Core / PostgreSQL endpoint
      const nextId =
        entries.length > 0 ? Math.max(...entries.map((r) => r.id)) + 1 : 1;
      const created = {
        id: nextId,
        type: typeValue || "PAYMENT",
        category: trimmedCategory,
        status: statusValue || "ACTIVE",
        createdDateAndTime: formatCurrentDateTime(),
        createdByUser: "SANDUN",
        terminatedDateAndTime: "",
        terminatedByUser: "",
      };
      setEntries((prev) => [created, ...prev]);
      setStatusFeedback(`Added account category "${trimmedCategory}".`);
    }

    setIsFormModalOpen(false);
    setEditingId(null);
  };

  const handleConfirmTerminate = () => {
    if (!terminateRow) return;
    const targetId = terminateRow.id;
    const targetCategory = terminateRow.category;

    // TODO (Backend/API): DELETE / PATCH terminate entry in ASP.NET Core / PostgreSQL endpoint
    setEntries((prev) => prev.filter((item) => item.id !== targetId));
    setTerminateRow(null);
    setStatusFeedback(`Terminated "${targetCategory}" (ID ${targetId}).`);
  };

  const columns = useMemo(
    () => [
      { key: "id", label: "ID" },
      { key: "type", label: "Type" },
      { key: "category", label: "Category" },
      { key: "status", label: "Status" },
      {
        key: "updateAction",
        label: "",
        sortable: false,
        render: (row) => (
          <button
            type="button"
            onClick={() => openUpdateModal(row)}
            title="Update Account Category"
            aria-label={`Update account category ${row.id}`}
            className={styles.updateIconBtn}
          >
            &#8644;
          </button>
        ),
      },
      {
        key: "terminateAction",
        label: "",
        sortable: false,
        render: (row) => (
          <button
            type="button"
            onClick={() => openTerminateModal(row)}
            title="Terminate Entry"
            aria-label={`Terminate entry ${row.id}`}
            className={styles.deleteIconBtn}
          >
            &#128465;
          </button>
        ),
      },
      {
        key: "historyAction",
        label: "",
        sortable: false,
        render: (row) => (
          <button
            type="button"
            onClick={() => openHistoryModal(row)}
            title="View History"
            aria-label={`View history for ${row.id}`}
            className={styles.historyIconBtn}
          >
            &#8634;
          </button>
        ),
      },
    ],
    [openUpdateModal, openTerminateModal, openHistoryModal],
  );

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <div className={styles.headerActionRow}>
          <PageHeader title="Commercial Advance Account Category Details" />

          <button
            type="button"
            onClick={openAddModal}
            className={styles.addCategoryLinkBtn}
          >
            <span className={styles.plusSign}>+</span>
            <span>Account Category</span>
          </button>
        </div>

        <div className={styles.tableWrap}>
          <DataTable
            columns={columns}
            data={entries}
            emptyMessage="No commercial advance account categories found"
            pageSize={10}
            showExportButtons={false}
            showEntriesDropdown={false}
            alwaysShowControls={true}
            customToolbarLeft={
              <button
                type="button"
                onClick={() => {
                  // TODO (Backend/API): Trigger PDF export endpoint or print sheet
                  window.print();
                }}
                className={styles.pdfBtn}
              >
                PDF
              </button>
            }
            exportFileName="commercial-advance-account-category"
            pdfTitle="Department of Animal Production & Health - Commercial Advance Account Category Details"
          />
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Add / Update Account Category Details Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={
          formMode === "update"
            ? "Update Account Category Details"
            : "Add Account Category Details"
        }
        size="md"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="submit"
              form="accountCategoryForm"
              variant="primary"
              className={styles.zeroRadiusBtn}
            >
              {formMode === "update" ? "Update" : "Submit"}
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsFormModalOpen(false)}
              className={styles.zeroRadiusBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="accountCategoryForm"
          onSubmit={handleSaveCategoryForm}
          className={styles.modalFormStack}
        >
          <div className={styles.fieldGroup}>
            <label htmlFor="accountCategoryInput" className={styles.label}>
              Account Category
            </label>
            <input
              id="accountCategoryInput"
              type="text"
              placeholder="Account Category"
              value={accountCategoryText}
              onChange={(e) => setAccountCategoryText(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.selectFieldWrap}>
            <SearchableSelect
              id="accountCategoryTypeSelect"
              label="Type"
              options={TYPE_OPTIONS}
              value={typeValue}
              onChange={setTypeValue}
              placeholder="PAYMENT"
            />
          </div>

          <div className={styles.selectFieldWrap}>
            <SearchableSelect
              id="accountCategoryStatusSelect"
              label="Status"
              options={STATUS_OPTIONS}
              value={statusValue}
              onChange={setStatusValue}
              placeholder="ACTIVE"
            />
          </div>
        </form>
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={Boolean(historyRow)}
        onClose={() => setHistoryRow(null)}
        title="History"
        size="lg"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setHistoryRow(null)}
              className={styles.zeroRadiusBtn}
            >
              Cancel
            </ActionButton>
          </div>
        }
      >
        {historyRow && (
          <div className={styles.historyTableWrap}>
            <table className={styles.historyTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Created date and time</th>
                  <th>Created by user</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Terminated date and time</th>
                  <th>Terminated by user</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.historyIdGreenCell}>{historyRow.id}</td>
                  <td>{historyRow.createdDateAndTime}</td>
                  <td>{historyRow.createdByUser}</td>
                  <td>{historyRow.category}</td>
                  <td>{historyRow.status}</td>
                  <td>{historyRow.terminatedDateAndTime}</td>
                  <td>{historyRow.terminatedByUser}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </Modal>

      {/* Terminate Entry Confirmation Modal */}
      <Modal
        isOpen={Boolean(terminateRow)}
        onClose={() => setTerminateRow(null)}
        title="Terminate entry"
        size="md"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setTerminateRow(null)}
              className={styles.zeroRadiusBtn}
            >
              No
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={handleConfirmTerminate}
              className={styles.zeroRadiusBtn}
            >
              Yes
            </ActionButton>
          </div>
        }
      >
        {terminateRow && (
          <p className={styles.terminatePrompt}>
            Are you sure do you want to remove{" "}
            <strong>{terminateRow.category}</strong> from the system
          </p>
        )}
      </Modal>
    </div>
  );
}
