"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./capex-budget-create.module.css";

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
    const yr = Number(value) || 2026;
    const start = Math.floor(yr / 10) * 10;
    setDecadeStart(start);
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
          className={`${styles.yearInput} ${isOpen ? styles.yearInputActive : ""}`}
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
                const isOutsideDecade =
                  yr < decadeStart || yr > decadeStart + 9;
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
  multiple = true,
  searchOnly = false,
  showSelectActions = false,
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
    </div>
  );
}

export default function CapexBudgetCreatePage() {
  const [budgetYear, setBudgetYear] = useState("2026");
  const [selectedComponents, setSelectedComponents] = useState([]);
  const [selectedSubComponents, setSelectedSubComponents] = useState([]);
  const [selectedBoardActivities, setSelectedBoardActivities] = useState([]);
  const [selectedSubActivities, setSelectedSubActivities] = useState([]);
  const [anuradhapura, setAnuradhapura] = useState("0");
  const [polonnaruwa, setPolonnaruwa] = useState("0");
  const [rows, setRows] = useState([]);
  const [alertModal, setAlertModal] = useState(null);

  const handleAddRow = () => {
    const compName =
      selectedComponents.length > 0 ? selectedComponents.join(", ") : "N/A";
    const subCompName =
      selectedSubComponents.length > 0
        ? selectedSubComponents.join(", ")
        : "N/A";
    const boardActName =
      selectedBoardActivities.length > 0
        ? selectedBoardActivities.join(", ")
        : "N/A";
    const subActName =
      selectedSubActivities.length > 0
        ? selectedSubActivities.join(", ")
        : "N/A";

    setRows((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        componentName: compName,
        subComponentName: subCompName,
        boardActivityName: boardActName,
        subActivityName: subActName,
        anuradhapuraya: anuradhapura === "" ? "0" : anuradhapura,
        polonnaruwa: polonnaruwa === "" ? "0" : polonnaruwa,
      },
    ]);

    setAnuradhapura("0");
    setPolonnaruwa("0");
  };

  const handleSubmit = () => {
    if (rows.length === 0) {
      setAlertModal({
        title: "Error",
        message: "Please add at least one Capex budget entry",
      });
      return;
    }

    setAlertModal({
      title: "Submitted",
      message: `Capex budget details (${rows.length} row(s)) submitted for ${budgetYear}.`,
    });
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Top Filter & Entry Card */}
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Capex Budget Details</h1>

        <div className={styles.formGrid}>
          {/* Row 1 */}
          <YearPickerField
            id="capexBudgetYear"
            label="Budget Year"
            value={budgetYear}
            onChange={setBudgetYear}
          />

          <SearchSelectField
            id="capexComponentBtn"
            label="Component"
            options={COMPONENTS}
            selectedValues={selectedComponents}
            onChangeSelected={setSelectedComponents}
            placeholder="Nothing Selected"
            multiple={false}
          />

          <SearchSelectField
            id="capexSubComponentBtn"
            label="Sub Component"
            options={SUB_COMPONENTS}
            selectedValues={selectedSubComponents}
            onChangeSelected={setSelectedSubComponents}
            placeholder="Nothing Selected"
            searchOnly
          />

          <SearchSelectField
            id="capexBoardActivityBtn"
            label="Board Activity"
            options={BOARD_ACTIVITIES}
            selectedValues={selectedBoardActivities}
            onChangeSelected={setSelectedBoardActivities}
            placeholder="Nothing Selected"
            searchOnly
          />

          {/* Row 2 */}
          <SearchSelectField
            id="capexSubActivityBtn"
            label="Sub Activity"
            options={SUB_ACTIVITIES}
            selectedValues={selectedSubActivities}
            onChangeSelected={setSelectedSubActivities}
            placeholder="Nothing Selected"
            multiple
            showSelectActions
          />

          <div className={styles.fieldGroup}>
            <label htmlFor="capexAnuradhapura" className={styles.label}>
              Anuradhapura
            </label>
            <input
              id="capexAnuradhapura"
              type="text"
              className={styles.numberInput}
              value={anuradhapura}
              onChange={(e) => setAnuradhapura(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="capexPolonnaruwa" className={styles.label}>
              Polonnaruwa
            </label>
            <input
              id="capexPolonnaruwa"
              type="text"
              className={styles.numberInput}
              value={polonnaruwa}
              onChange={(e) => setPolonnaruwa(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <span className={styles.spacerLabel} aria-hidden="true">
              ADD
            </span>
            <button
              type="button"
              className={styles.tealBtn}
              onClick={handleAddRow}
            >
              ADD
            </button>
          </div>
        </div>
      </section>

      {/* Middle Table Card */}
      <section className={styles.card}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Component name</th>
                <th className={styles.th}>Sub Component name</th>
                <th className={styles.th}>Board Activity name</th>
                <th className={styles.th}>Sub Activity name</th>
                <th className={styles.th}>Anuradhapuraya</th>
                <th className={styles.th}>Polonnaruwa</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.emptyRowSpace} />
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.componentName}</td>
                    <td>{row.subComponentName}</td>
                    <td>{row.boardActivityName}</td>
                    <td>{row.subActivityName}</td>
                    <td>{row.anuradhapuraya}</td>
                    <td>{row.polonnaruwa}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Submit Strip Card */}
      <section className={styles.submitCard}>
        <button
          type="button"
          className={styles.submitBtn}
          onClick={handleSubmit}
        >
          Submit
        </button>
      </section>

      {/* Alert Modal */}
      {alertModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="capexModalTitle"
        >
          <div className={styles.modalBox}>
            <h2 id="capexModalTitle" className={styles.modalTitle}>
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