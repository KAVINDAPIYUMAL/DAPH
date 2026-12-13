"use client";

import { useState, useMemo } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import styles from "./diary-knowledge.module.css";

// TODO (Backend/API): Replace seed Diary Knowledge types & entries with ASP.NET Core GET endpoints
const KNOWLEDGE_TYPE_OPTIONS = [
  { value: "Publications", label: "Publications" },
  { value: "Dairy Management", label: "Dairy Management" },
  { value: "Animal Nutrition", label: "Animal Nutrition" },
  { value: "Veterinary Care", label: "Veterinary Care" },
];

const INITIAL_KNOWLEDGE_ITEMS = [
  {
    id: 1,
    knowledgeType: "Dairy Management",
    title: "Clean Milk Production Practices",
    description: "Guidelines for hygienic milking and udder care",
    url: "https://www.youtube.com/watch?v=7_Pqd_-xYL4",
    expireDate: "2027-06-12",
  },
  {
    id: 2,
    knowledgeType: "Animal Nutrition",
    title: "Balanced TMR Feeding for Lactating Cows",
    description: "Roughage to concentrate ratio and mineral mix",
    url: "https://www.youtube.com/watch?v=-h5k9KeHfHs",
    expireDate: "2027-08-15",
  },
];

const DEFAULT_EXPIRE_DATE = "2027-06-12";

export default function DiaryKnowledgeConfigurationPage() {
  const [knowledgeItems, setKnowledgeItems] = useState(INITIAL_KNOWLEDGE_ITEMS);
  const [selectedType, setSelectedType] = useState("");
  const [activeFilterType, setActiveFilterType] = useState(null);
  const [statusFeedback, setStatusFeedback] = useState("");

  // Add Video Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [expireDate, setExpireDate] = useState(DEFAULT_EXPIRE_DATE);

  const isTypeSelected = Boolean(selectedType);

  const handleTypeChange = (nextType) => {
    setSelectedType(nextType);
    setStatusFeedback("");
    if (!nextType) {
      setActiveFilterType(null);
    }
  };

  const handleViewData = () => {
    if (!selectedType) {
      setStatusFeedback("Please select a Daily Knowledge Type first.");
      return;
    }
    // TODO (Backend/API): Fetch Diary Knowledge items for selectedType from ASP.NET Core GET endpoint
    setActiveFilterType(selectedType);
    setStatusFeedback("");
  };

  const openAddVideoModal = () => {
    if (!selectedType) {
      setStatusFeedback("Please select a Daily Knowledge Type first.");
      return;
    }
    setStatusFeedback("");
    setVideoTitle("");
    setVideoDescription("");
    setVideoUrl("");
    setExpireDate(DEFAULT_EXPIRE_DATE);
    setIsAddModalOpen(true);
  };

  const handleAddVideoSubmit = (e) => {
    e.preventDefault();
    if (!selectedType) return;

    const trimmedTitle = videoTitle.trim();
    const trimmedDesc = videoDescription.trim();
    const trimmedUrl = videoUrl.trim();
    const trimmedExpire = expireDate || DEFAULT_EXPIRE_DATE;

    if (!trimmedTitle || !trimmedDesc || !trimmedUrl) return;

    // TODO (Backend/API): POST new Diary Knowledge video entry to ASP.NET Core / PostgreSQL endpoint
    const created = {
      id: Date.now(),
      knowledgeType: selectedType,
      title: trimmedTitle,
      description: trimmedDesc,
      url: trimmedUrl,
      expireDate: trimmedExpire,
    };

    setKnowledgeItems((prev) => [created, ...prev]);
    setActiveFilterType(selectedType);
    setIsAddModalOpen(false);
    setStatusFeedback(`Added "${trimmedTitle}" under ${selectedType}.`);
  };

  const filteredData = useMemo(() => {
    if (!activeFilterType) return [];
    return knowledgeItems.filter(
      (item) => item.knowledgeType === activeFilterType,
    );
  }, [knowledgeItems, activeFilterType]);

  const columns = useMemo(
    () => [
      { key: "title", label: "Title" },
      { key: "description", label: "Description" },
      {
        key: "url",
        label: "URL",
        render: (row) =>
          row.url ? (
            <a
              href={row.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.urlLink}
            >
              {row.url}
            </a>
          ) : (
            ""
          ),
      },
      { key: "expireDate", label: "Expire Date" },
    ],
    [],
  );

  const showTableControls = Boolean(activeFilterType);

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <PageHeader title="Diary Knowledge Configuration" />

        <div className={styles.topToolbarRow}>
          <div className={styles.filterLeftGroup}>
            <div className={styles.selectWrap}>
              <SearchableSelect
                id="dailyKnowledgeTypeSelect"
                label="Daily Knowledge Type"
                options={KNOWLEDGE_TYPE_OPTIONS}
                value={selectedType}
                onChange={handleTypeChange}
                placeholder="Nothing Selected"
              />
            </div>

            <button
              type="button"
              onClick={handleViewData}
              disabled={!isTypeSelected}
              className={styles.viewDataBtn}
            >
              View data
            </button>
          </div>

          <button
            type="button"
            onClick={openAddVideoModal}
            disabled={!isTypeSelected}
            className={styles.addVideoBtn}
          >
            <span>+</span>
            <span>Add Video</span>
          </button>
        </div>

        <div className={styles.tableWrap}>
          <DataTable
            columns={columns}
            data={filteredData}
            emptyMessage="No data available in table"
            pageSize={10}
            showExportButtons={showTableControls}
            showEntriesDropdown={false}
            alwaysShowControls={showTableControls}
            exportFileName="diary-knowledge-configuration"
            pdfTitle="Department of Animal Production & Health - Diary Knowledge Configuration"
          />
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Add Video Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Video"
        size="lg"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="submit"
              form="addDiaryKnowledgeVideoForm"
              variant="primary"
              className={styles.zeroRadiusBtn}
            >
              Submit
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsAddModalOpen(false)}
              className={styles.zeroRadiusBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="addDiaryKnowledgeVideoForm"
          onSubmit={handleAddVideoSubmit}
          className={styles.modalFormStack}
        >
          <div className={styles.fieldGroup}>
            <label htmlFor="diaryVideoTitleInput" className={styles.label}>
              Video Title
            </label>
            <input
              id="diaryVideoTitleInput"
              type="text"
              placeholder="Video Title"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="diaryVideoDescInput" className={styles.label}>
              Video Description
            </label>
            <input
              id="diaryVideoDescInput"
              type="text"
              placeholder="Video Description"
              value={videoDescription}
              onChange={(e) => setVideoDescription(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="diaryVideoUrlInput" className={styles.label}>
              Video URL
            </label>
            <input
              id="diaryVideoUrlInput"
              type="text"
              placeholder="Video URL"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="diaryExpireDateInput" className={styles.label}>
              Expire Date
            </label>
            <input
              id="diaryExpireDateInput"
              type="date"
              value={expireDate}
              onChange={(e) => setExpireDate(e.target.value)}
              required
              className={styles.input}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
