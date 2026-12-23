"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./allocate-salary-to-vs.module.css";

const REQUEST_REFERENCES = [];

const ACCOUNT_TYPES = [
  "CAPEX BUDGET",
  "OPEX BUDGET",
  "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
  "DEPOSIT PAYMENT - TENDER DEPOSIT",
  "DEPOSIT PAYMENT - OTHER",
  "COMMERCIAL ADVANCE PAYMENT",
  "PUBLIC ADVANCE B PAYMENT",
  "TEMPORARY PAYMENT",
];

const ACCOUNT_CATEGORIES = [];
const VOTES = [];
const BROAD_ACTIVITIES = ["N/A"];

const LOCATIONS = [
  "ADMINISTRATIVE",
  "ANURADHAPURA",
  "POLONNARUWA",
  "ANURADHAPURA (ENP)",
  "ANURADHAPURA (CNP)",
  "ANURADHAPURA (INU/WEWA)",
  "GALNEWA",
  "HOROBOPOTHANA",
  "MEDAWACHCHIYA",
  "MIHINTALE",
  "GALENBINDUNUWEWA",
  "NOOCHIYAGAMA",
  "PADAVIYA",
  "KAHATAGASDIGILIYA",
  "PALUGASWEWA",
  "RAJANGANAYA",
  "OTHER",
  "COLOMBO",
  "MINNERIYA",
  "THIRAPPANE",
];

function SelectSearchField({
  id,
  label,
  options = [],
  selectedValues,
  onChangeSelected,
  placeholder = "Nothing selected",
  multiple = true,
  searchOnly = false,
  showSelectActions = true,
  onAfterSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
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
      if (onAfterSelect) onAfterSelect(val, next);
    } else {
      const next = selectedValues[0] === val ? [] : [val];
      onChangeSelected(next);
      setIsOpen(false);
      if (onAfterSelect) onAfterSelect(val, next);
    }
  };

  const handleSelectAll = () => {
    const filteredVals = filteredOptions.map((o) => o.value);
    const merged = Array.from(new Set([...selectedValues, ...filteredVals]));
    onChangeSelected(merged);
    if (onAfterSelect) onAfterSelect(filteredVals[0] ?? "", merged);
  };

  const handleDeselectAll = () => {
    if (!searchText.trim()) {
      onChangeSelected([]);
      if (onAfterSelect) onAfterSelect("", []);
      return;
    }
    const filteredSet = new Set(filteredOptions.map((o) => o.value));
    const next = selectedValues.filter((item) => !filteredSet.has(item));
    onChangeSelected(next);
    if (onAfterSelect) onAfterSelect("", next);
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

      <div className={styles.multiSelectBox}>
        <button
          id={id}
          type="button"
          className={`${styles.multiSelectTrigger} ${
            isOpen ? styles.multiSelectTriggerOpen : ""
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
            className={`${styles.multiSelectMenu} ${
              searchOnly ? styles.searchOnlyMenu : ""
            }`}
          >
            <div className={styles.multiSearchWrap}>
              <input
                type="text"
                className={styles.multiSearchInput}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                autoFocus
                aria-label={`Search ${label}`}
              />
            </div>

            {!searchOnly && showSelectActions && (
              <div className={styles.multiActionRow}>
                <button
                  type="button"
                  className={styles.multiActionBtn}
                  onClick={handleSelectAll}
                >
                  Select All
                </button>
                <button
                  type="button"
                  className={styles.multiActionBtn}
                  onClick={handleDeselectAll}
                >
                  Deselect All
                </button>
              </div>
            )}

            {!searchOnly && (
              <ul className={styles.multiOptionsList} role="listbox">
                {filteredOptions.length === 0 ? (
                  <li className={styles.multiEmptyItem}>No results matched</li>
                ) : (
                  filteredOptions.map((opt) => {
                    const isSelected = selectedValues.includes(opt.value);
                    return (
                      <li
                        key={opt.value}
                        role="option"
                        aria-selected={isSelected}
                        className={`${styles.multiOptionItem} ${
                          isSelected ? styles.multiOptionSelected : ""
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

export default function AllocateSalaryToVsPage() {
  const [selectedRequestRefs, setSelectedRequestRefs] = useState([]);
  const [selectedAccountTypes, setSelectedAccountTypes] = useState([]);
  const [selectedAccountCategories, setSelectedAccountCategories] = useState([]);
  const [selectedVotes, setSelectedVotes] = useState([]);
  const [selectedBroadActivities, setSelectedBroadActivities] = useState(["N/A"]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  const [allocatedRows, setAllocatedRows] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [alertModal, setAlertModal] = useState(null);

  const handleAccountTypeSelect = (pickedValue) => {
    setSelectedAccountTypes(pickedValue ? [pickedValue] : []);
    if (pickedValue) {
      setIsLoading(true);
      window.setTimeout(() => {
        setIsLoading(false);
        setAlertModal({
          title: "Error",
          message: "Error occured in database operation SLT Error",
        });
      }, 450);
    }
  };

  const handleAddNewRequest = () => {
    setAlertModal({
      title: "Error",
      message: "Error occured in database operation SLT Error",
    });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();

    if (selectedVotes.length === 0) {
      setAlertModal({
        title: "Error",
        message: "Please Select a Vote",
      });
      return;
    }

    setAlertModal({
      title: "Error",
      message: "Error occured in database operation SLT Error",
    });
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();

    if (selectedVotes.length === 0) {
      setAlertModal({
        title: "Error",
        message: "Please Select a Vote",
      });
      return;
    }

    if (allocatedRows.length === 0 && !remarks.trim()) {
      setAlertModal({
        title: "Error",
        message: "Please Select a Vote",
      });
      return;
    }

    setAlertModal({
      title: "Error",
      message: "Error occured in database operation SLT Error",
    });
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Top Filter & Request Card */}
      <section className={styles.card}>
        <div className={styles.cardHeaderRow}>
          <h1 className={styles.pageTitle}>Allocate Salary to VS</h1>

          <button
            type="button"
            className={styles.addRequestBtn}
            onClick={handleAddNewRequest}
          >
            <span>Add New Department Salary</span>
            <span>Request</span>
          </button>
        </div>

        <form onSubmit={handleFilterSubmit} className={styles.formGrid}>
          {/* Row 1 */}
          <SelectSearchField
            id="salaryRequestRefBtn"
            label="Request Reference"
            options={REQUEST_REFERENCES}
            selectedValues={selectedRequestRefs}
            onChangeSelected={setSelectedRequestRefs}
            placeholder="Nothing selected"
            searchOnly
          />

          <SelectSearchField
            id="salaryAccountTypeBtn"
            label="Account Type"
            options={ACCOUNT_TYPES}
            selectedValues={selectedAccountTypes}
            onChangeSelected={setSelectedAccountTypes}
            placeholder="choose one of the following"
            multiple={false}
            showSelectActions={false}
            onAfterSelect={handleAccountTypeSelect}
          />

          <SelectSearchField
            id="salaryAccountCategoryBtn"
            label="Account Category"
            options={ACCOUNT_CATEGORIES}
            selectedValues={selectedAccountCategories}
            onChangeSelected={setSelectedAccountCategories}
            placeholder="Nothing Selected"
            searchOnly
          />

          <SelectSearchField
            id="salaryVoteBtn"
            label="Vote"
            options={VOTES}
            selectedValues={selectedVotes}
            onChangeSelected={setSelectedVotes}
            placeholder="choose one of the following"
            searchOnly
          />

          {/* Row 2 */}
          <SelectSearchField
            id="salaryBroadActivityBtn"
            label="Broad Activity"
            options={BROAD_ACTIVITIES}
            selectedValues={selectedBroadActivities}
            onChangeSelected={setSelectedBroadActivities}
            placeholder="N/A"
            showSelectActions={false}
          />

          <SelectSearchField
            id="salaryLocationBtn"
            label="Location"
            options={LOCATIONS}
            selectedValues={selectedLocations}
            onChangeSelected={setSelectedLocations}
            placeholder="Nothing selected"
            multiple
            showSelectActions
          />

          <div className={styles.fieldGroup}>
            <span className={styles.spacerLabel} aria-hidden="true">
              Submit
            </span>
            <button type="submit" className={styles.filterSubmitBtn}>
              Submit
            </button>
          </div>

          <div className={styles.fieldGroup} aria-hidden="true" />
        </form>
      </section>

      {/* Bottom Allocation Table, Remarks & Final Submit Card */}
      <section className={styles.card}>
        <form onSubmit={handleFinalSubmit}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Location</th>
                  <th className={styles.th}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {allocatedRows.length === 0 ? (
                  <tr>
                    <td className={styles.emptyTd} />
                    <td className={styles.emptyTd} />
                  </tr>
                ) : (
                  allocatedRows.map((row, index) => (
                    <tr key={row.id ?? index}>
                      <td>{row.location}</td>
                      <td>{row.amount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className={styles.remarksGroup}>
            <label htmlFor="salaryRemarks" className={styles.remarksLabel}>
              Remarks
            </label>
            <textarea
              id="salaryRemarks"
              rows={4}
              placeholder="value"
              className={styles.remarksTextarea}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <div className={styles.bottomActionRow}>
            <button type="submit" className={styles.finalSubmitBtn}>
              Submit
            </button>
          </div>
        </form>
      </section>

      {/* Brief Loading Overlay */}
      {isLoading && (
        <div className={styles.loaderBackdrop} aria-live="polite">
          <div className={styles.loaderSpinner} />
        </div>
      )}

      {/* Dark Maroon Error Modal matching Screenshots */}
      {alertModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="salaryModalTitle"
        >
          <div className={styles.modalBox}>
            <div className={styles.errorIconCircle} aria-hidden="true">
              ✕
            </div>
            <h2 id="salaryModalTitle" className={styles.modalTitle}>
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