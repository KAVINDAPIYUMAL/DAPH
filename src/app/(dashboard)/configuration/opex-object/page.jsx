"use client";

import { useState, useMemo, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import styles from "./opex-object.module.css";

// TODO (Backend/API): Replace seed Opex object code records & category prefixes with ASP.NET Core GET endpoints
const MAIN_CATEGORY_OPTIONS = [
  { value: "Personal Emoluments", label: "Personal Emoluments" },
  { value: "Traveling Expenses", label: "Traveling Expenses" },
  { value: "Supplies", label: "Supplies" },
  { value: "Maintenance", label: "Maintenance" },
  { value: "Services", label: "Services" },
];

const CATEGORY_CODE_PREFIXES = {
  "Personal Emoluments": 1000,
  "Traveling Expenses": 1100,
  Supplies: 1200,
  Maintenance: 1300,
  Services: 1400,
};

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "ACTIVE" },
  { value: "INACTIVE", label: "INACTIVE" },
];

const INITIAL_OPEX_OBJECTS = [
  {
    id: 1,
    mainCategory: "Personal Emoluments",
    objectName: "Salaries and Wages",
    objectCode: "1001",
    status: "ACTIVE",
  },
  {
    id: 2,
    mainCategory: "Personal Emoluments",
    objectName: "Overtime and Holiday Payments",
    objectCode: "1002",
    status: "ACTIVE",
  },
  {
    id: 3,
    mainCategory: "Personal Emoluments",
    objectName: "Other Allowances",
    objectCode: "1003",
    status: "ACTIVE",
  },
  {
    id: 4,
    mainCategory: "Traveling Expenses",
    objectName: "Travelling - Domestic",
    objectCode: "1101",
    status: "ACTIVE",
  },
  {
    id: 5,
    mainCategory: "Traveling Expenses",
    objectName: "Travelling - Foreign",
    objectCode: "1102",
    status: "ACTIVE",
  },
  {
    id: 6,
    mainCategory: "Supplies",
    objectName: "Stationary and Office Requisites",
    objectCode: "1201",
    status: "ACTIVE",
  },
  {
    id: 7,
    mainCategory: "Supplies",
    objectName: "Fuel and Lubricants (including fuel allowances)",
    objectCode: "1202",
    status: "ACTIVE",
  },
  {
    id: 8,
    mainCategory: "Supplies",
    objectName: "Diets and Uniforms",
    objectCode: "1203",
    status: "ACTIVE",
  },
  {
    id: 9,
    mainCategory: "Supplies",
    objectName: "Medical Supplies",
    objectCode: "1204",
    status: "ACTIVE",
  },
  {
    id: 10,
    mainCategory: "Supplies",
    objectName: "Mechanical and Electrical Goods",
    objectCode: "1206",
    status: "ACTIVE",
  },
];

function getNextObjectCode(category, currentObjects) {
  if (!category) return "";
  const basePrefix = CATEGORY_CODE_PREFIXES[category] || 1500;
  const existingCodes = currentObjects
    .filter((item) => item.mainCategory === category)
    .map((item) => Number.parseInt(item.objectCode, 10))
    .filter((num) => !Number.isNaN(num));

  if (existingCodes.length === 0) {
    return String(basePrefix + 1);
  }
  return String(Math.max(...existingCodes) + 1);
}

export default function OpexObjectConfigurationPage() {
  const [objects, setObjects] = useState(INITIAL_OPEX_OBJECTS);
  const [statusFeedback, setStatusFeedback] = useState("");

  // Add / Update Object Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" | "update"
  const [editingId, setEditingId] = useState(null);
  const [mainCategory, setMainCategory] = useState("");
  const [objectName, setObjectName] = useState("");
  const [objectCode, setObjectCode] = useState("");
  const [statusValue, setStatusValue] = useState("ACTIVE");

  const openAddModal = () => {
    setModalMode("add");
    setEditingId(null);
    setMainCategory("");
    setObjectName("");
    setObjectCode("");
    setStatusValue("ACTIVE");
    setIsModalOpen(true);
  };

  const openUpdateModal = useCallback((row) => {
    setModalMode("update");
    setEditingId(row.id);
    setMainCategory(row.mainCategory || "");
    setObjectName(row.objectName || "");
    setObjectCode(row.objectCode || "");
    setStatusValue(row.status || "ACTIVE");
    setIsModalOpen(true);
  }, []);

  const handleMainCategoryChange = (selectedCategory) => {
    setMainCategory(selectedCategory);
    if (!selectedCategory) {
      setObjectCode("");
      return;
    }

    if (modalMode === "update" && editingId !== null) {
      const originalRow = objects.find((item) => item.id === editingId);
      if (originalRow && originalRow.mainCategory === selectedCategory) {
        setObjectCode(originalRow.objectCode);
        return;
      }
    }

    // TODO (Backend/API): Fetch next auto-generated Object Code for selected Main Category from ASP.NET Core endpoint
    const nextCode = getNextObjectCode(selectedCategory, objects);
    setObjectCode(nextCode);
  };

  const handleSaveObject = (e) => {
    e.preventDefault();
    const trimmedName = objectName.trim();
    const trimmedCode = objectCode.trim();

    if (!mainCategory || !trimmedName || !trimmedCode) return;

    if (modalMode === "update" && editingId !== null) {
      // TODO (Backend/API): PUT updated Opex object details to ASP.NET Core / PostgreSQL
      setObjects((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                mainCategory,
                objectName: trimmedName,
                objectCode: trimmedCode,
                status: statusValue || "ACTIVE",
              }
            : item,
        ),
      );
      setStatusFeedback(`Updated object "${trimmedName}" (${trimmedCode}).`);
    } else {
      // TODO (Backend/API): POST new Opex object details to ASP.NET Core / PostgreSQL
      const nextId =
        objects.length > 0 ? Math.max(...objects.map((r) => r.id)) + 1 : 1;
      const created = {
        id: nextId,
        mainCategory,
        objectName: trimmedName,
        objectCode: trimmedCode,
        status: statusValue || "ACTIVE",
      };
      setObjects((prev) => [created, ...prev]);
      setStatusFeedback(`Added object "${trimmedName}" (${trimmedCode}).`);
    }

    setIsModalOpen(false);
    setEditingId(null);
  };

  const columns = useMemo(
    () => [
      {
        key: "mainCategory",
        label: "Main Category",
        render: (row) => (
          <button
            type="button"
            onClick={() => openUpdateModal(row)}
            className={styles.categoryLinkBtn}
          >
            {row.mainCategory}
          </button>
        ),
      },
      { key: "objectName", label: "Object" },
      { key: "objectCode", label: "Object Code" },
      { key: "status", label: "Status" },
    ],
    [openUpdateModal],
  );

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <div className={styles.headerActionRow}>
          <PageHeader title="Opex Object Code Details" />

          <button
            type="button"
            onClick={openAddModal}
            className={styles.addObjectLinkBtn}
          >
            <span className={styles.plusSign}>+</span>
            <span>Object</span>
          </button>
        </div>

        <div className={styles.tableWrap}>
          <DataTable
            columns={columns}
            data={objects}
            emptyMessage="No opex object code details found"
            pageSize={10}
            showEntriesDropdown={true}
            showExportButtons={false}
            alwaysShowControls={true}
            exportFileName="opex-object-code-details"
            pdfTitle="Department of Animal Production & Health - Opex Object Code Details"
          />
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Add New Object / Update Object Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          modalMode === "update" ? "Update Object Details" : "Add New Object"
        }
        size="lg"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="submit"
              form="opexObjectForm"
              variant="primary"
              className={styles.zeroRadiusBtn}
            >
              {modalMode === "update" ? "Update" : "Submit"}
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className={styles.zeroRadiusBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="opexObjectForm"
          onSubmit={handleSaveObject}
          className={styles.modalFormStack}
        >
          <div className={styles.selectFieldWrap}>
            <SearchableSelect
              id="opexMainCategorySelect"
              label="Main Category"
              options={MAIN_CATEGORY_OPTIONS}
              value={mainCategory}
              onChange={handleMainCategoryChange}
              placeholder="choose one of the following"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="opexObjectNameInput" className={styles.label}>
              Object Name
            </label>
            <input
              id="opexObjectNameInput"
              type="text"
              placeholder="Object Name"
              value={objectName}
              onChange={(e) => setObjectName(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={`${styles.fieldGroup} ${styles.codeFieldGroup}`}>
            <label htmlFor="opexObjectCodeInput" className={styles.label}>
              Object Code
            </label>
            <input
              id="opexObjectCodeInput"
              type="text"
              placeholder="Object Code"
              value={objectCode}
              readOnly
              required
              className={`${styles.input} ${styles.objectCodeInput}`}
            />
          </div>

          <div className={styles.selectFieldWrap}>
            <SearchableSelect
              id="opexStatusSelect"
              label="Status"
              options={STATUS_OPTIONS}
              value={statusValue}
              onChange={setStatusValue}
              placeholder="ACTIVE"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
