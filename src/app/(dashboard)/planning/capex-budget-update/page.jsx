"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./capex-budget-update.module.css";

const REFERENCE_NUMBERS = [];

const COMPONENTS = [
  "Production and Productivity Improvement",
  "Marketing ,value addtion and income generating activities",
  "Veterinary Public Health Promotion",
  "Capacity Development",
  "Test component",
];

const SUB_COMPONENTS = [];
const BOARD_ACTIVITIES = [];
const SUB_ACTIVITIES = [];

function PlusIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3.5V20.5M3.5 12H20.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 6.5H19.5M9.5 6.5V4.5H14.5V6.5M7 6.5L8 19.5H16L17 6.5M10.5 10V16M13.5 10V16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WindowGridIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="23" height="23" rx="3.5" fill="currentColor" />
      <rect x="5.5" y="8.5" width="6" height="5" rx="0.8" fill="#ffffff" />
      <rect x="14.5" y="8.5" width="6" height="5" rx="0.8" fill="#ffffff" />
      <rect x="5.5" y="15.5" width="6" height="5" rx="0.8" fill="#ffffff" />
      <rect x="14.5" y="15.5" width="6" height="5" rx="0.8" fill="#ffffff" />
    </svg>
  );
}

function DownloadBoxIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
      <path
        d="M12 6.5V14M12 14L8.8 10.8M12 14L15.2 10.8M7.5 17H16.5"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EditBoxIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
      <path
        d="M15.8 6.6L17.4 8.2L10.8 14.8L8.5 15.5L9.2 13.2L15.8 6.6Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function YearPickerField({ id, label, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [decadeStart, setDecadeStart] = useState(2020);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleOpen = () => {
    const yr = Number(value) || 2027;
    setDecadeStart(Math.floor(yr / 10) * 10);
    setIsOpen((prev) => !prev);
  };

  const gridYears = useMemo(() => {
    const list = [];
    for (let y = decadeStart - 1; y <= decadeStart + 10; y += 1) {
      list.push(y);
    }
    return list;
  }, [decadeStart]);

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <input
          id={id}
          type="text"
          readOnly
          className={`${styles.grayBoxInput} ${styles.yearBoxInput} ${
            isOpen ? styles.activeFocusRing : ""
          }`}
          value={value}
          onClick={handleOpen}
        />

        {isOpen && (
          <div className={styles.yearPopup}>
            <div className={styles.yearPopupHeader}>
              <button
                type="button"
                className={styles.decadeNavBtn}
                onClick={() => setDecadeStart((d) => d - 10)}
                aria-label="Previous decade"
              >
                «
              </button>
              <span className={styles.decadeTitle}>
                {decadeStart}-{decadeStart + 9}
              </span>
              <button
                type="button"
                className={styles.decadeNavBtn}
                onClick={() => setDecadeStart((d) => d + 10)}
                aria-label="Next decade"
              >
                »
              </button>
            </div>

            <div className={styles.yearGrid}>
              {gridYears.map((yr) => {
                const isOutsideDecade = yr < decadeStart || yr > decadeStart + 9;
                const isSelected = String(yr) === String(value);

                return (
                  <button
                    key={yr}
                    type="button"
                    className={`${styles.yearCellBtn} ${
                      isOutsideDecade ? styles.yearOutside : ""
                    } ${isSelected ? styles.yearSelected : ""}`}
                    onClick={() => {
                      onChange(String(yr));
                      setIsOpen(false);
                    }}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SearchSelectField({
  id,
  label,
  options = [],
  selectedValues,
  onChangeSelected,
  placeholder = "Nothing Selected",
  multiple = false,
  searchOnly = false,
  showSelectActions = false,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === "string"
          ? { value: opt, label: opt }
          : { value: opt.value, label: opt.label }
      ),
    [options]
  );

  const filteredOptions = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter((opt) =>
      String(opt.label).toLowerCase().includes(q)
    );
  }, [normalizedOptions, searchText]);

  const handleToggleOption = (val) => {
    if (multiple) {
      const next = selectedValues.includes(val)
        ? selectedValues.filter((item) => item !== val)
        : [...selectedValues, val];
      onChangeSelected(next);
    } else {
      const next = selectedValues[0] === val ? [] : [val];
      onChangeSelected(next);
      setIsOpen(false);
    }
  };

  const handleSelectAll = () => {
    const filteredVals = filteredOptions.map((o) => o.value);
    const merged = Array.from(new Set([...selectedValues, ...filteredVals]));
    onChangeSelected(merged);
  };

  const handleDeselectAll = () => {
    if (!searchText.trim()) {
      onChangeSelected([]);
      return;
    }
    const filteredSet = new Set(filteredOptions.map((o) => o.value));
    onChangeSelected(selectedValues.filter((item) => !filteredSet.has(item)));
  };

  const displayText =
    selectedValues.length === 0
      ? placeholder
      : selectedValues
          .map((val) => {
            const found = normalizedOptions.find((o) => o.value === val);
            return found ? found.label : val;
          })
          .join(", ");

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <button
          id={id}
          type="button"
          className={`${styles.selectTrigger} ${
            isOpen ? styles.selectTriggerOpen : ""
          }`}
          onClick={() => setIsOpen((prev) => !prev)}
          title={displayText}
        >
          <span
            className={
              selectedValues.length === 0
                ? styles.placeholderText
                : styles.selectedText
            }
          >
            {displayText}
          </span>
          <span className={styles.caret} aria-hidden="true">
            ▼
          </span>
        </button>

        {isOpen && (
          <div
            className={`${styles.dropdownMenu} ${
              searchOnly ? styles.searchOnlyMenu : ""
            }`}
          >
            <div className={styles.searchWrap}>
              <input
                type="text"
                className={styles.searchInput}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                autoFocus
                aria-label={`Search ${label}`}
              />
            </div>

            {!searchOnly && showSelectActions && (
              <div className={styles.actionRow}>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={handleSelectAll}
                >
                  <span>Select</span>
                  <span>All</span>
                </button>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={handleDeselectAll}
                >
                  <span>Deselect</span>
                  <span>All</span>
                </button>
              </div>
            )}

            {!searchOnly && (
              <ul className={styles.optionsList} role="listbox">
                {filteredOptions.length === 0 ? (
                  <li className={styles.emptyOption}>No results matched</li>
                ) : (
                  filteredOptions.map((opt) => {
                    const isSelected = selectedValues.includes(opt.value);
                    return (
                      <li
                        key={opt.value}
                        role="option"
                        aria-selected={isSelected}
                        className={`${styles.optionItem} ${
                          isSelected ? styles.optionSelected : ""
                        }`}
                        onClick={() => handleToggleOption(opt.value)}
                      >
                        <span>{opt.label}</span>
                        {isSelected && (
                          <span className={styles.checkMark} aria-hidden="true">
                            ✓
                          </span>
                        )}
                      </li>
                    );
                  })
                )}
              </ul>
            )}
          </div>
        )}
      </div>

      {children}
    </div>
  );
}

export default function CapexBudgetUpdatePage() {
  const [budgetYear, setBudgetYear] = useState("2027");
  const [selectedRefNumbers, setSelectedRefNumbers] = useState([]);
  const [lastBudgetAmount, setLastBudgetAmount] = useState("");
  const [currentBudgetStatus, setCurrentBudgetStatus] = useState("");

  const [selectedComponents, setSelectedComponents] = useState([]);
  const [selectedSubComponents, setSelectedSubComponents] = useState([]);
  const [selectedBoardActivities, setSelectedBoardActivities] = useState([]);
  const [selectedSubActivities, setSelectedSubActivities] = useState([]);

  const [anuradhapura, setAnuradhapura] = useState("0");
  const [polonnaruwa, setPolonnaruwa] = useState("0");
  const [alertModal, setAlertModal] = useState(null);

  const openNotice = (title, message) => {
    setAlertModal({ title, message });
  };

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Edit Capex budget data</h1>

        <div className={styles.formGrid}>
          {/* Row 1 */}
          <YearPickerField
            id="editBudgetYear"
            label="Budget Year"
            value={budgetYear}
            onChange={setBudgetYear}
          />

          <SearchSelectField
            id="editReferenceNumber"
            label="Reference Number"
            options={REFERENCE_NUMBERS}
            selectedValues={selectedRefNumbers}
            onChangeSelected={setSelectedRefNumbers}
            placeholder="Nothing Selected"
            searchOnly
          >
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.downloadIconBtn}
                aria-label="Load reference data"
                title="Load reference data"
                onClick={() =>
                  openNotice(
                    "Info",
                    selectedRefNumbers.length > 0
                      ? `Loaded reference: ${selectedRefNumbers.join(", ")}`
                      : "Please select a Reference Number first."
                  )
                }
              >
                <DownloadBoxIcon />
              </button>
            </div>
          </SearchSelectField>

          <div className={styles.fieldGroup}>
            <label htmlFor="editLastBudgetAmount" className={styles.label}>
              Last Budget Amount
            </label>
            <input
              id="editLastBudgetAmount"
              type="text"
              placeholder="value"
              className={styles.grayBoxInput}
              value={lastBudgetAmount}
              onChange={(e) => setLastBudgetAmount(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="editCurrentBudgetStatus" className={styles.label}>
              Current Budget Status
            </label>
            <input
              id="editCurrentBudgetStatus"
              type="text"
              placeholder="date"
              className={styles.grayBoxInput}
              value={currentBudgetStatus}
              onChange={(e) => setCurrentBudgetStatus(e.target.value)}
            />
          </div>

          {/* Row 2 */}
          <SearchSelectField
            id="editComponent"
            label="Component"
            options={COMPONENTS}
            selectedValues={selectedComponents}
            onChangeSelected={setSelectedComponents}
            placeholder="Nothing Selected"
          >
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.plusIconBtn}
                aria-label="Add component"
                title="Add component"
                onClick={() => openNotice("Component", "Add component action.")}
              >
                <PlusIcon />
              </button>
              <button
                type="button"
                className={styles.trashIconBtn}
                aria-label="Delete component"
                title="Delete component"
                onClick={() => {
                  setSelectedComponents([]);
                  openNotice("Component", "Component selection cleared.");
                }}
              >
                <TrashIcon />
              </button>
              <button
                type="button"
                className={styles.gridBlueIconBtn}
                aria-label="Component details"
                title="Component details"
                onClick={() =>
                  openNotice(
                    "Component",
                    selectedComponents.length > 0
                      ? `Selected: ${selectedComponents.join(", ")}`
                      : "No component selected."
                  )
                }
              >
                <WindowGridIcon />
              </button>
            </div>
          </SearchSelectField>

          <SearchSelectField
            id="editSubComponent"
            label="Sub Component"
            options={SUB_COMPONENTS}
            selectedValues={selectedSubComponents}
            onChangeSelected={setSelectedSubComponents}
            placeholder="Nothing Selected"
            searchOnly
          >
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.plusIconBtn}
                aria-label="Add sub component"
                title="Add sub component"
                onClick={() =>
                  openNotice("Sub Component", "Add sub component action.")
                }
              >
                <PlusIcon />
              </button>
              <button
                type="button"
                className={styles.trashIconBtn}
                aria-label="Delete sub component"
                title="Delete sub component"
                onClick={() => {
                  setSelectedSubComponents([]);
                  openNotice("Sub Component", "Sub component selection cleared.");
                }}
              >
                <TrashIcon />
              </button>
            </div>
          </SearchSelectField>

          <SearchSelectField
            id="editBoardActivity"
            label="Board Activity"
            options={BOARD_ACTIVITIES}
            selectedValues={selectedBoardActivities}
            onChangeSelected={setSelectedBoardActivities}
            placeholder="Nothing Selected"
            searchOnly
          >
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.plusIconBtn}
                aria-label="Add board activity"
                title="Add board activity"
                onClick={() =>
                  openNotice("Board Activity", "Add board activity action.")
                }
              >
                <PlusIcon />
              </button>
              <button
                type="button"
                className={styles.trashIconBtn}
                aria-label="Delete board activity"
                title="Delete board activity"
                onClick={() => {
                  setSelectedBoardActivities([]);
                  openNotice(
                    "Board Activity",
                    "Board activity selection cleared."
                  );
                }}
              >
                <TrashIcon />
              </button>
            </div>
          </SearchSelectField>

          <SearchSelectField
            id="editSubActivity"
            label="Sub Activity"
            options={SUB_ACTIVITIES}
            selectedValues={selectedSubActivities}
            onChangeSelected={setSelectedSubActivities}
            placeholder="Nothing Selected"
            multiple
            showSelectActions
          >
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.plusIconBtn}
                aria-label="Add sub activity"
                title="Add sub activity"
                onClick={() =>
                  openNotice("Sub Activity", "Add sub activity action.")
                }
              >
                <PlusIcon />
              </button>
              <button
                type="button"
                className={styles.trashIconBtn}
                aria-label="Delete sub activity"
                title="Delete sub activity"
                onClick={() => {
                  setSelectedSubActivities([]);
                  openNotice("Sub Activity", "Sub activity selection cleared.");
                }}
              >
                <TrashIcon />
              </button>
            </div>
          </SearchSelectField>

          {/* Row 3 */}
          <div className={styles.fieldGroup}>
            <label htmlFor="editAnuradhapura" className={styles.label}>
              Anuradhapura
            </label>
            <input
              id="editAnuradhapura"
              type="text"
              className={styles.grayBoxInput}
              value={anuradhapura}
              onChange={(e) => setAnuradhapura(e.target.value)}
            />
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.blueEditSquareBtn}
                aria-label="Edit Anuradhapura allocation"
                title="Edit Anuradhapura allocation"
                onClick={() =>
                  openNotice(
                    "Anuradhapura",
                    `Current value: ${anuradhapura || "0"}`
                  )
                }
              >
                <EditBoxIcon />
              </button>
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="editPolonnaruwa" className={styles.label}>
              Polonnaruwa
            </label>
            <input
              id="editPolonnaruwa"
              type="text"
              className={styles.grayBoxInput}
              value={polonnaruwa}
              onChange={(e) => setPolonnaruwa(e.target.value)}
            />
            <div className={styles.miniActionsRow}>
              <button
                type="button"
                className={styles.blueEditSquareBtn}
                aria-label="Edit Polonnaruwa allocation"
                title="Edit Polonnaruwa allocation"
                onClick={() =>
                  openNotice(
                    "Polonnaruwa",
                    `Current value: ${polonnaruwa || "0"}`
                  )
                }
              >
                <EditBoxIcon />
              </button>
            </div>
          </div>

          <div className={styles.fieldGroup} aria-hidden="true" />
          <div className={styles.fieldGroup} aria-hidden="true" />
        </div>
      </section>

      {alertModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="updateModalTitle"
        >
          <div className={styles.modalBox}>
            <h2 id="updateModalTitle" className={styles.modalTitle}>
              {alertModal.title}
            </h2>
            <p className={styles.modalText}>{alertModal.message}</p>
            <button
              type="button"
              className={styles.okBtn}
              onClick={() => setAlertModal(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}