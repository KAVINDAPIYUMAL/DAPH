"use client";

import { useState, useMemo, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import styles from "./area-code.module.css";

// TODO (Backend/API): Replace VS Office options & area code rows with ASP.NET Core GET endpoints
const VS_OFFICE_OPTIONS = [
  {
    value: "ADMINISTRATIVE",
    label: "ADMINISTRATIVE HEAD OFFICE",
  },
  {
    value: "ANURADHAPURAYA",
    label: "ANURADHAPURAYA DISTRICT VETERINARY SURGEON OFFICE",
  },
  {
    value: "POLONNARUWA",
    label: "POLONNARUWA DISTRICT VETERINARY SURGEON OFFICE",
  },
  {
    value: "ANURADHAPURA (CNP)",
    label: "ANURADHAPURA (CNP) VETERINARY SURGEON OFFICE",
  },
  {
    value: "ANURADHAPURA (ENP)",
    label: "ANURADHAPURA (ENP) VETERINARY SURGEON OFFICE",
  },
  {
    value: "GALENBINDUNUWEWA",
    label: "GALENBINDUNUWEWA VETERINARY SURGEON OFFICE",
  },
  {
    value: "GALNEWA",
    label: "GALNEWA VETERINARY SURGEON OFFICE",
  },
  {
    value: "HOROWPOTHANA",
    label: "HOROWPOTHANA VETERINARY SURGEON OFFICE",
  },
  {
    value: "IPALOGAMA",
    label: "IPALOGAMA VETERINARY SURGEON OFFICE",
  },
  {
    value: "KAHATAGASDIGILIYA",
    label: "KAHATAGASDIGILIYA VETERINARY SURGEON OFFICE",
  },
  {
    value: "KEBITHIGOLLAWA",
    label: "KEBITHIGOLLAWA VETERINARY SURGEON OFFICE",
  },
  {
    value: "KEKIRAWA",
    label: "KEKIRAWA VETERINARY SURGEON OFFICE",
  },
  {
    value: "MEDAWACHCHIYA",
    label: "MEDAWACHCHIYA VETERINARY SURGEON OFFICE",
  },
  {
    value: "MIHINTALE",
    label: "MIHINTALE VETERINARY SURGEON OFFICE",
  },
  {
    value: "NACHCHADUWA",
    label: "NACHCHADUWA VETERINARY SURGEON OFFICE",
  },
  {
    value: "NOCHCHIYAGAMA",
    label: "NOCHCHIYAGAMA VETERINARY SURGEON OFFICE",
  },
  {
    value: "PADAVIYA",
    label: "PADAVIYA VETERINARY SURGEON OFFICE",
  },
  {
    value: "PALAGALA",
    label: "PALAGALA VETERINARY SURGEON OFFICE",
  },
  {
    value: "PALUGASWEWA",
    label: "PALUGASWEWA VETERINARY SURGEON OFFICE",
  },
];

const INITIAL_AREA_CODE_RECORDS = [
  {
    id: 1,
    vsOffice: "GALENBINDUNUWEWA",
    location: "GALENBINDUNUWEWA",
    areaCode: "7127",
  },
  {
    id: 2,
    vsOffice: "GALENBINDUNUWEWA",
    location: "GALENBINDUNUWEWA",
    areaCode: "123",
  },
];

export default function AreaCodeConfigurationPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [activeFilterOffice, setActiveFilterOffice] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const [records, setRecords] = useState(INITIAL_AREA_CODE_RECORDS);
  const [statusFeedback, setStatusFeedback] = useState("");

  // Modal state for both "+ Add Area Code" and row edit pencil icon
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" | "edit"
  const [editingId, setEditingId] = useState(null);
  const [modalAreaCode, setModalAreaCode] = useState("");
  const [modalVsOffice, setModalVsOffice] = useState("");

  const handleViewData = () => {
    if (!selectedVsOffice) {
      setStatusFeedback("Please select a VS Office first.");
      return;
    }
    setActiveFilterOffice(selectedVsOffice);
    setHasSearched(true);
    setStatusFeedback("");
  };

  const openAddModal = () => {
    setModalMode("add");
    setEditingId(null);
    setModalAreaCode("");
    setModalVsOffice(selectedVsOffice || activeFilterOffice || "");
    setIsModalOpen(true);
  };

  const openEditModal = useCallback(
    (row) => {
      setModalMode("edit");
      setEditingId(row.id);
      setModalAreaCode(row.areaCode || "");
      setModalVsOffice(
        row.vsOffice || selectedVsOffice || activeFilterOffice || "",
      );
      setIsModalOpen(true);
    },
    [selectedVsOffice, activeFilterOffice],
  );

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const trimmedCode = modalAreaCode.trim();
    if (!trimmedCode) return;

    const targetOffice =
      modalVsOffice ||
      selectedVsOffice ||
      activeFilterOffice ||
      "GALENBINDUNUWEWA";

    if (modalMode === "edit" && editingId !== null) {
      // TODO (Backend/API): PUT updated area code to ASP.NET Core / PostgreSQL endpoint
      setRecords((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                vsOffice: targetOffice,
                location: targetOffice,
                areaCode: trimmedCode,
              }
            : item,
        ),
      );
      setStatusFeedback(`Updated area code to ${trimmedCode}.`);
    } else {
      // TODO (Backend/API): POST new area code to ASP.NET Core / PostgreSQL endpoint
      const newEntry = {
        id: Date.now(),
        vsOffice: targetOffice,
        location: targetOffice,
        areaCode: trimmedCode,
      };
      setRecords((prev) => [...prev, newEntry]);
      if (!selectedVsOffice) {
        setSelectedVsOffice(targetOffice);
      }
      setActiveFilterOffice(targetOffice);
      setHasSearched(true);
      setStatusFeedback(`Added area code ${trimmedCode} for ${targetOffice}.`);
    }

    setIsModalOpen(false);
    setModalAreaCode("");
    setEditingId(null);
  };

  const filteredData = useMemo(() => {
    if (!hasSearched || !activeFilterOffice) {
      return [];
    }
    return records.filter(
      (item) =>
        item.vsOffice.toUpperCase() === activeFilterOffice.toUpperCase(),
    );
  }, [records, hasSearched, activeFilterOffice]);

  const columns = useMemo(
    () => [
      { key: "location", label: "Location" },
      { key: "areaCode", label: "Area Code" },
      {
        key: "actions",
        label: "",
        sortable: false,
        render: (row) => (
          <button
            type="button"
            onClick={() => openEditModal(row)}
            title="Edit Area Code"
            aria-label={`Edit area code ${row.areaCode}`}
            className={styles.editIconBtn}
          >
            &#9998;
          </button>
        ),
      },
    ],
    [openEditModal],
  );

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <PageHeader title="Area Code Configuration" />

        {/* Top Filter & Add Area Code Row */}
        <div className={styles.topControlsRow}>
          <div className={styles.filterLeftGroup}>
            <div className={styles.vsSelectWrap}>
              <SearchableSelect
                id="areaCodeVsOfficeSelect"
                label="VS Office"
                options={VS_OFFICE_OPTIONS}
                value={selectedVsOffice}
                onChange={setSelectedVsOffice}
                placeholder="choose one of the following"
              />
            </div>

            <button
              type="button"
              onClick={handleViewData}
              className={styles.viewDataBtn}
            >
              View data
            </button>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className={styles.addAreaCodeBtn}
          >
            + Add Area Code
          </button>
        </div>

        {/* Data Table Section */}
        {!hasSearched ? (
          <div className={styles.emptyHeaderTableWrap}>
            <table className={styles.emptyHeaderTable}>
              <thead>
                <tr>
                  <th>Location</th>
                  <th>Area Code</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <DataTable
              columns={columns}
              data={filteredData}
              emptyMessage="No area codes configured for this VS Office"
              pageSize={10}
              showExportButtons={true}
              showEntriesDropdown={false}
              alwaysShowControls={true}
              exportFileName="area-code-configuration"
              pdfTitle="Department of Animal Production & Health - Area Code Configuration"
            />
          </div>
        )}

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Add / Edit Area Code Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title=""
        size="md"
        footer={
          <div className={styles.modalFooterBar}>
            <ActionButton
              type="submit"
              form="areaCodeForm"
              variant="primary"
              className={styles.modalBtn}
            >
              Submit
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className={styles.modalBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="areaCodeForm"
          onSubmit={handleModalSubmit}
          className={styles.modalFormStack}
        >
          <div className={styles.modalFieldGroup}>
            <label htmlFor="areaCodeInput" className={styles.modalLabel}>
              Area Code
            </label>
            <input
              id="areaCodeInput"
              type="text"
              placeholder="Area Code"
              value={modalAreaCode}
              onChange={(e) => setModalAreaCode(e.target.value)}
              required
              className={styles.modalInput}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
