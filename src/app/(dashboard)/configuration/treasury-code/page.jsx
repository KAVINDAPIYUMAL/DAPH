"use client";

import { useState, useMemo, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import Modal from "@/components/Modal";
import styles from "./treasury-code.module.css";

// TODO (Backend/API): Replace seed treasury head, programme & project records with ASP.NET Core GET endpoints
const INITIAL_TREASURY_RECORDS = [
  {
    id: 1,
    headNo: "622",
    programmeNo: "45",
    projectNo: "5",
    reasonForUpdate: "Initial treasury allocation",
  },
  {
    id: 2,
    headNo: "622",
    programmeNo: "12",
    projectNo: "1",
    reasonForUpdate: "Livestock farm programme",
  },
  {
    id: 3,
    headNo: "285",
    programmeNo: "01",
    projectNo: "2",
    reasonForUpdate: "Veterinary health services",
  },
];

export default function TreasuryCodeConfigurationPage() {
  const [records, setRecords] = useState(INITIAL_TREASURY_RECORDS);
  const [selectedHeadNo, setSelectedHeadNo] = useState("622");
  const [selectedProgrammeNo, setSelectedProgrammeNo] = useState("45");
  const [statusFeedback, setStatusFeedback] = useState("");

  // Modal state for Add (+), Delete (trash), and Edit Project No (pencil icon)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" | "edit" | "delete"
  const [modalHeadNo, setModalHeadNo] = useState("");
  const [modalProgrammeNo, setModalProgrammeNo] = useState("");
  const [modalProjectNo, setModalProjectNo] = useState("");
  const [modalReason, setModalReason] = useState("");

  const headOptions = useMemo(() => {
    const uniqueHeads = Array.from(
      new Set(records.map((item) => item.headNo).filter(Boolean)),
    );
    return uniqueHeads.map((head) => ({
      value: head,
      label: head,
    }));
  }, [records]);

  const programmeOptions = useMemo(() => {
    if (!selectedHeadNo) return [];
    const matching = records
      .filter((item) => item.headNo === selectedHeadNo)
      .map((item) => item.programmeNo)
      .filter(Boolean);
    const uniqueProgrammes = Array.from(new Set(matching));
    return uniqueProgrammes.map((prog) => ({
      value: prog,
      label: prog,
    }));
  }, [records, selectedHeadNo]);

  const activeRecord = useMemo(() => {
    if (!selectedHeadNo && !selectedProgrammeNo) return null;
    if (selectedHeadNo && selectedProgrammeNo) {
      return (
        records.find(
          (item) =>
            item.headNo === selectedHeadNo &&
            item.programmeNo === selectedProgrammeNo,
        ) || null
      );
    }
    return records.find((item) => item.headNo === selectedHeadNo) || null;
  }, [records, selectedHeadNo, selectedProgrammeNo]);

  const handleHeadChange = useCallback((newHead) => {
    setSelectedHeadNo(newHead);
    setSelectedProgrammeNo("");
    setStatusFeedback("");
  }, []);

  const handleProgrammeChange = useCallback((newProg) => {
    setSelectedProgrammeNo(newProg);
    setStatusFeedback("");
  }, []);

  const openAddModal = useCallback(() => {
    setModalMode("add");
    setModalHeadNo("");
    setModalProgrammeNo("");
    setModalProjectNo("");
    setModalReason("");
    setIsModalOpen(true);
  }, []);

  const openEditProjectModal = useCallback(() => {
    if (!activeRecord && !selectedHeadNo) {
      setStatusFeedback("Please select a Head No first.");
      return;
    }
    setModalMode("edit");
    setModalHeadNo(activeRecord ? activeRecord.headNo : selectedHeadNo);
    setModalProgrammeNo(
      activeRecord ? activeRecord.programmeNo : selectedProgrammeNo,
    );
    setModalProjectNo(activeRecord ? activeRecord.projectNo : "");
    setModalReason("");
    setIsModalOpen(true);
  }, [activeRecord, selectedHeadNo, selectedProgrammeNo]);

  const handleDeleteSelected = useCallback(() => {
    if (!selectedHeadNo) {
      setStatusFeedback("Please select a Head No to delete.");
      return;
    }
    setModalMode("delete");
    setModalHeadNo(selectedHeadNo);
    setModalProgrammeNo(selectedProgrammeNo);
    setModalProjectNo(activeRecord ? activeRecord.projectNo : "");
    setModalReason("");
    setIsModalOpen(true);
  }, [selectedHeadNo, selectedProgrammeNo, activeRecord]);

  const handleModalSubmit = (e) => {
    e.preventDefault();

    if (modalMode === "delete") {
      // TODO (Backend/API): DELETE treasury head/programme record with reason in ASP.NET Core / PostgreSQL
      setRecords((prev) =>
        prev.filter((item) => {
          if (selectedProgrammeNo) {
            return !(
              item.headNo === selectedHeadNo &&
              item.programmeNo === selectedProgrammeNo
            );
          }
          return item.headNo !== selectedHeadNo;
        }),
      );
      setSelectedHeadNo("");
      setSelectedProgrammeNo("");
      setIsModalOpen(false);
      setStatusFeedback("Deleted selected item.");
      return;
    }

    const trimmedHead = modalHeadNo.trim();
    const trimmedProg = modalProgrammeNo.trim();
    const trimmedProj = modalProjectNo.trim();
    const trimmedReason = modalReason.trim();

    if (!trimmedHead || !trimmedProg || !trimmedProj) return;

    if (modalMode === "edit") {
      // TODO (Backend/API): PUT updated project number & reason to ASP.NET Core / PostgreSQL
      setRecords((prev) =>
        prev.map((item) =>
          item.headNo === trimmedHead && item.programmeNo === trimmedProg
            ? {
                ...item,
                projectNo: trimmedProj,
                reasonForUpdate: trimmedReason || item.reasonForUpdate,
              }
            : item,
        ),
      );
      setStatusFeedback(
        `Updated Project No to ${trimmedProj} for Head ${trimmedHead} / Programme ${trimmedProg}.`,
      );
    } else {
      // TODO (Backend/API): POST new Head No, Programme No & Project No to ASP.NET Core / PostgreSQL
      const created = {
        id: Date.now(),
        headNo: trimmedHead,
        programmeNo: trimmedProg,
        projectNo: trimmedProj,
        reasonForUpdate: trimmedReason,
      };
      setRecords((prev) => [created, ...prev]);
      setSelectedHeadNo(trimmedHead);
      setSelectedProgrammeNo(trimmedProg);
      setStatusFeedback(
        `Added Head No ${trimmedHead}, Programme No ${trimmedProg}, Project No ${trimmedProj}.`,
      );
    }

    setIsModalOpen(false);
  };

  const modalTitle =
    modalMode === "delete" ? "Delete selected item" : "Add Head No";

  const renderHeadIcons = () => (
    <>
      <span
        role="button"
        tabIndex={0}
        onClick={openAddModal}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") openAddModal();
        }}
        title="Add Head No"
        aria-label="Add Head No"
        className={styles.addPlusIcon}
      >
        +
      </span>
      <span
        role="button"
        tabIndex={0}
        onClick={handleDeleteSelected}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleDeleteSelected();
        }}
        title="Delete Head No"
        aria-label="Delete Head No"
        className={styles.trashIcon}
      >
        &#128465;
      </span>
    </>
  );

  const renderProgrammeIcons = () => (
    <>
      <span
        role="button"
        tabIndex={0}
        onClick={openAddModal}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") openAddModal();
        }}
        title="Add Programme No"
        aria-label="Add Programme No"
        className={styles.addPlusIcon}
      >
        +
      </span>
      <span
        role="button"
        tabIndex={0}
        onClick={handleDeleteSelected}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleDeleteSelected();
        }}
        title="Delete Programme No"
        aria-label="Delete Programme No"
        className={styles.trashIcon}
      >
        &#128465;
      </span>
    </>
  );

  const renderProjectIcons = () => (
    <span
      role="button"
      tabIndex={0}
      onClick={openEditProjectModal}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") openEditProjectModal();
      }}
      title="Edit Project No"
      aria-label="Edit Project No"
      className={styles.pencilEditIcon}
    >
      &#9998;
    </span>
  );

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <PageHeader title="Edit Project Data" />

        <div className={styles.threeColRow}>
          {/* Column 1: Head No */}
          <div className={styles.colField}>
            <SearchableSelect
              id="treasuryHeadNoSelect"
              label="Head No"
              options={headOptions}
              value={selectedHeadNo}
              onChange={handleHeadChange}
              placeholder="Nothing Selected"
            />
            <div className={styles.mobileInlineIcons}>{renderHeadIcons()}</div>
          </div>

          {/* Column 2: Programme No */}
          <div className={styles.colField}>
            <SearchableSelect
              id="treasuryProgrammeNoSelect"
              label="Programme No"
              options={programmeOptions}
              value={selectedProgrammeNo}
              onChange={handleProgrammeChange}
              placeholder="Nothing Selected"
            />
            <div className={styles.mobileInlineIcons}>
              {renderProgrammeIcons()}
            </div>
          </div>

          {/* Column 3: Project No Input */}
          <div className={styles.colField}>
            <label htmlFor="treasuryProjectNoInput" className={styles.label}>
              Project No
            </label>
            <input
              id="treasuryProjectNoInput"
              type="text"
              readOnly
              value={activeRecord ? activeRecord.projectNo : ""}
              placeholder="value"
              className={`${styles.input} ${styles.grayValueInput}`}
            />
            <div className={styles.mobileInlineIcons}>
              {renderProjectIcons()}
            </div>
          </div>
        </div>

        {/* Desktop Inline Action Icons Row aligned across all 3 columns */}
        <div className={styles.desktopIconsLineRow}>
          <div className={styles.iconGroupCol}>{renderHeadIcons()}</div>
          <div className={styles.iconGroupCol}>{renderProgrammeIcons()}</div>
          <div className={styles.iconGroupCol}>{renderProjectIcons()}</div>
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Add Head No / Edit / Delete selected item Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
        size="lg"
        headerVariant="danger"
        footer={
          <div className={styles.modalFooterActions}>
            {modalMode === "delete" ? (
              <button
                type="submit"
                form="treasuryModalForm"
                className={styles.deleteConfirmBtn}
              >
                Delete
              </button>
            ) : (
              <ActionButton
                type="submit"
                form="treasuryModalForm"
                variant="primary"
                className={styles.zeroRadiusBtn}
              >
                Submit
              </ActionButton>
            )}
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
          id="treasuryModalForm"
          onSubmit={handleModalSubmit}
          className={styles.modalFormStack}
        >
          {modalMode === "delete" ? (
            <div className={styles.fieldGroup}>
              <label htmlFor="deleteReasonInput" className={styles.label}>
                Reason for delete
              </label>
              <textarea
                id="deleteReasonInput"
                rows={4}
                placeholder="value"
                value={modalReason}
                onChange={(e) => setModalReason(e.target.value)}
                className={styles.textarea}
              />
            </div>
          ) : (
            <>
              <div className={styles.fieldGroup}>
                <label htmlFor="modalHeadNoInput" className={styles.label}>
                  Head No
                </label>
                <input
                  id="modalHeadNoInput"
                  type="text"
                  placeholder="value"
                  value={modalHeadNo}
                  readOnly={modalMode === "edit"}
                  onChange={(e) => setModalHeadNo(e.target.value)}
                  required
                  className={`${styles.input} ${
                    modalMode === "edit" ? styles.grayValueInput : ""
                  }`}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="modalProgrammeNoInput" className={styles.label}>
                  Programme No
                </label>
                <input
                  id="modalProgrammeNoInput"
                  type="text"
                  placeholder="value"
                  value={modalProgrammeNo}
                  readOnly={modalMode === "edit"}
                  onChange={(e) => setModalProgrammeNo(e.target.value)}
                  required
                  className={`${styles.input} ${
                    modalMode === "edit" ? styles.grayValueInput : ""
                  }`}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="modalProjectNoInput" className={styles.label}>
                  Project No
                </label>
                <input
                  id="modalProjectNoInput"
                  type="text"
                  placeholder="value"
                  value={modalProjectNo}
                  onChange={(e) => setModalProjectNo(e.target.value)}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="modalReasonInput" className={styles.label}>
                  Reason for Update
                </label>
                <textarea
                  id="modalReasonInput"
                  rows={4}
                  placeholder="value"
                  value={modalReason}
                  onChange={(e) => setModalReason(e.target.value)}
                  className={styles.textarea}
                />
              </div>
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}
