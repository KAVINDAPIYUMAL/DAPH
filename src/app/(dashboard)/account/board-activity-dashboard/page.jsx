"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./fa-activity-dashboard.module.css";

const MAIN_COMPONENTS = [
  "Production and Productivity Improvement",
  "Marketing ,value addtion and income generating activities",
  "Veterinary Public Health Promotion",
  "Capacity Development",
  "Test component",
];

const SUB_COMPONENTS = [
  "Milk Production Development",
  "Meat & Poultry Production",
  "Animal Health & Disease Control",
  "Livestock Breeding Improvement",
];

const BOARD_ACTIVITIES = [
  "Dairy Farm Development up to commercial Level",
  "Commercial Poultry Farming Support",
  "Veterinary Clinic & Field Service",
  "Feed & Fodder Development",
];

const LOCATIONS = [
  "ADMINISTRATIVE HEAD OFFICE",
  "ANURADHAPURA DISTRICT VETERINARY SURGEON OFFICE",
  "POLONNARUWA DISTRICT VETERINARY SURGEON OFFICE",
  "ANURADHAPURA (CNP) VETERINARY SURGEON OFFICE",
  "POLONNARUWA (CNP) VETERINARY SURGEON OFFICE",
  "GALENBINDNUWEWA VETERINARY SURGEON OFFICE",
  "GALNEWA VETERINARY SURGEON OFFICE",
  "HOROWPOTHANA VETERINARY SURGEON OFFICE",
  "IPOLOGAMA VETERINARY SURGEON OFFICE",
  "KAHATAGASDIGILIYA VETERINARY SURGEON OFFICE",
  "KEBITHIGOLLWA VETERINARY SURGEON OFFICE",
  "KEKIRAWA VETERINARY SURGEON OFFICE",
  "MEDAWACHCHIYA VETERINARY SURGEON OFFICE",
  "MIHINTALE VETERINARY SURGEON OFFICE",
  "NACHCHADUWA VETERINARY SURGEON OFFICE",
  "NOCHIYAGAMA VETERINARY SURGEON OFFICE",
  "PADAVIYA VETERINARY SURGEON OFFICE",
  "PALAGALA VETERINARY SURGEON OFFICE",
  "PALUGASWEWA VETERINARY SURGEON OFFICE",
  "RAJANGANAYA VETERINARY SURGEON OFFICE",
  "RAMBEWA VETERINARY SURGEON OFFICE",
  "THAMBUTHTHEGAMA VETERINARY SURGEON OFFICE",
  "THALAWA VETERINARY SURGEON OFFICE",
  "THIRAPPANE VETERINARY SURGEON OFFICE",
  "WILACHCHIYA VETERINARY SURGEON OFFICE",
  "DIMBULAGALA VETERINARY SURGEON OFFICE",
  "ELAHARA VETERINARY SURGEON OFFICE",
  "LANKAPURA VETERINARY SURGEON OFFICE",
  "MEDIRIGIRIYA VETERINARY SURGEON OFFICE",
  "HIGURAKGODA VETERINARY SURGEON OFFICE",
  "THAMNKADUWA VETERINARY SURGEON OFFICE",
  "WELIKANDA VETERINARY SURGEON OFFICE",
  "ACCOUNT HEAD OFFICE",
  "DEVELOPMENT HEAD OFFICE",
  "OTHER HEAD OFFICE",
  "MINNERIYA VETERINARY SURGEON OFFICE",
  "POLONNARUWA VETERINARY HOSPITAL",
  "BAKMOOONA VETERINARY SURGEON OFFICE",
  "THIRAPPANE ATTACHED FARMS",
  "ANURADHAPURAYA VETERINARY HOSPITAL",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatSlashDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function parseSlashDate(str) {
  if (!str) return new Date(2026, 11, 1);
  const parts = str.split("/").map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(2026, 11, 1);
}

function DatePickerField({ id, label, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => parseSlashDate(value));
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleOpen = () => {
    setViewDate(parseSlashDate(value));
    setIsOpen((prev) => !prev);
  };

  const calendarCells = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells = [];

    for (let i = firstDayIndex - 1; i >= 0; i -= 1) {
      const dNum = daysInPrevMonth - i;
      cells.push({
        key: `prev-${dNum}`,
        day: dNum,
        dateObj: new Date(year, month - 1, dNum),
        outside: true,
      });
    }

    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({
        key: `curr-${d}`,
        day: d,
        dateObj: new Date(year, month, d),
        outside: false,
      });
    }

    let nextDay = 1;
    while (cells.length < 42) {
      cells.push({
        key: `next-${nextDay}`,
        day: nextDay,
        dateObj: new Date(year, month + 1, nextDay),
        outside: true,
      });
      nextDay += 1;
    }

    return cells;
  }, [viewDate]);

  return (
    <div className={styles.fieldGroup} ref={wrapRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <input
          id={id}
          type="text"
          readOnly
          className={`${styles.grayDateInput} ${isOpen ? styles.focusBlue : ""}`}
          value={value}
          onClick={handleOpen}
        />

        {isOpen && (
          <div className={styles.calendarPopup}>
            <div className={styles.calendarHeader}>
              <button
                type="button"
                className={styles.calNavBtn}
                aria-label="Previous month"
                onClick={() =>
                  setViewDate(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                  )
                }
              >
                «
              </button>
              <span className={styles.calMonthTitle}>
                {MONTH_NAMES[viewDate.getMonth()]} {viewDate.getFullYear()}
              </span>
              <button
                type="button"
                className={styles.calNavBtn}
                aria-label="Next month"
                onClick={() =>
                  setViewDate(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                  )
                }
              >
                »
              </button>
            </div>

            <div className={styles.calWeekRow}>
              {WEEK_DAYS.map((wd) => (
                <span key={wd} className={styles.calWeekCell}>
                  {wd}
                </span>
              ))}
            </div>

            <div className={styles.calDaysGrid}>
              {calendarCells.map((cell) => {
                const formatted = formatSlashDate(cell.dateObj);
                const isSelected = formatted === value;

                return (
                  <button
                    key={cell.key}
                    type="button"
                    className={`${styles.calDayBtn} ${
                      cell.outside ? styles.calDayOutside : ""
                    } ${isSelected ? styles.calDaySelected : ""}`}
                    onClick={() => {
                      onChange(formatted);
                      setIsOpen(false);
                    }}
                  >
                    {cell.day}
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

function SearchableDropdownField({
  id,
  label,
  options = [],
  selectedValues,
  onChangeSelected,
  placeholder = "Nothing selected",
  multiple = true,
  showSelectActions = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query]);

  const handleToggle = (item) => {
    if (multiple) {
      const next = selectedValues.includes(item)
        ? selectedValues.filter((v) => v !== item)
        : [...selectedValues, item];
      onChangeSelected(next);
    } else {
      const next = selectedValues[0] === item ? [] : [item];
      onChangeSelected(next);
      setIsOpen(false);
    }
  };

  const handleSelectAll = () => {
    const merged = Array.from(new Set([...selectedValues, ...filtered]));
    onChangeSelected(merged);
  };

  const handleDeselectAll = () => {
    if (!query.trim()) {
      onChangeSelected([]);
      return;
    }
    const filteredSet = new Set(filtered);
    onChangeSelected(selectedValues.filter((v) => !filteredSet.has(v)));
  };

  const displayText =
    selectedValues.length === 0 ? placeholder : selectedValues.join(", ");

  return (
    <div className={styles.fieldGroup} ref={wrapRef}>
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
                : styles.valueText
            }
          >
            {displayText}
          </span>
          <span className={styles.caret} aria-hidden="true">
            ▼
          </span>
        </button>

        {isOpen && (
          <div className={styles.dropdownMenu}>
            <div className={styles.searchWrap}>
              <input
                type="text"
                className={styles.searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label={`Search ${label}`}
              />
            </div>

            {showSelectActions && (
              <div className={styles.actionRow}>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={handleSelectAll}
                >
                  Select All
                </button>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={handleDeselectAll}
                >
                  Deselect All
                </button>
              </div>
            )}

            <ul className={styles.optionsList} role="listbox">
              {filtered.length === 0 ? (
                <li className={styles.emptyOption}>No results matched</li>
              ) : (
                filtered.map((opt) => {
                  const isSelected = selectedValues.includes(opt);
                  return (
                    <li
                      key={opt}
                      role="option"
                      aria-selected={isSelected}
                      className={`${styles.optionItem} ${
                        isSelected ? styles.optionSelected : ""
                      }`}
                      onClick={() => handleToggle(opt)}
                    >
                      <span>{opt}</span>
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
          </div>
        )}
      </div>
    </div>
  );
}

export default function FaActivityDashboardPage() {
  const [startDate, setStartDate] = useState("2026/01/01");
  const [endDate, setEndDate] = useState("2026/12/01");
  const [selectedMainComponents, setSelectedMainComponents] = useState([]);
  const [selectedSubComponents, setSelectedSubComponents] = useState([]);
  const [selectedBoardActivities, setSelectedBoardActivities] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedFilter, setSubmittedFilter] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedFilter({
        startDate,
        endDate,
        mainComponent: selectedMainComponents[0] || "All",
        subComponent: selectedSubComponents[0] || "All",
        boardActivity: selectedBoardActivities[0] || "All",
        locationsCount: selectedLocations.length,
      });
    }, 900);
  };

  return (
    <div className={styles.pageContainer}>
      <form className={styles.filterCard} onSubmit={handleSubmit}>
        <div className={styles.topRowGrid}>
          <DatePickerField
            id="faStartDate"
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />

          <DatePickerField
            id="faEndDate"
            label="End Date"
            value={endDate}
            onChange={setEndDate}
          />

          <SearchableDropdownField
            id="faMainComponent"
            label="Main Component"
            options={MAIN_COMPONENTS}
            selectedValues={selectedMainComponents}
            onChangeSelected={setSelectedMainComponents}
            placeholder="Nothing selected"
            multiple={false}
            showSelectActions={false}
          />

          <SearchableDropdownField
            id="faSubComponent"
            label="Sub Component"
            options={SUB_COMPONENTS}
            selectedValues={selectedSubComponents}
            onChangeSelected={setSelectedSubComponents}
            placeholder="Nothing selected"
            multiple={false}
            showSelectActions={false}
          />
        </div>

        <div className={styles.bottomRowGrid}>
          <SearchableDropdownField
            id="faBoardActivity"
            label="BoardActivity"
            options={BOARD_ACTIVITIES}
            selectedValues={selectedBoardActivities}
            onChangeSelected={setSelectedBoardActivities}
            placeholder="Nothing selected"
            multiple={false}
            showSelectActions
          />

          <SearchableDropdownField
            id="faLocation"
            label="Location"
            options={LOCATIONS}
            selectedValues={selectedLocations}
            onChangeSelected={setSelectedLocations}
            placeholder="Nothing selected"
            multiple={false}
            showSelectActions
          />

          <div className={styles.submitCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              Submit
            </span>
            <button type="submit" className={styles.maroonSubmitBtn}>
              Submit
            </button>
          </div>
        </div>

        {submittedFilter && (
          <div className={styles.summaryBar}>
            <span>
              <strong>{submittedFilter.startDate}</strong> –{" "}
              <strong>{submittedFilter.endDate}</strong> | Main:{" "}
              <strong>{submittedFilter.mainComponent}</strong> | Sub:{" "}
              <strong>{submittedFilter.subComponent}</strong> | Board Activity:{" "}
              <strong>{submittedFilter.boardActivity}</strong> | Location:{" "}
              <strong>
                {selectedLocations[0] || `${submittedFilter.locationsCount} selected`}
              </strong>
            </span>
            <button
              type="button"
              className={styles.dismissBtn}
              onClick={() => setSubmittedFilter(null)}
            >
              Clear
            </button>
          </div>
        )}
      </form>

      <footer className={styles.pageFooter}>
        Powered by Sri Lanka Telecom
      </footer>

      {isSubmitting && (
        <div className={styles.loaderOverlay} aria-live="polite">
          <svg
            className={styles.deerLoader}
            width="96"
            height="96"
            viewBox="0 0 96 96"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M26 68L31 50L22 39L14 42M22 39L19 28M31 50L56 48L67 36L73 39L64 52L66 72M56 48L52 72M31 50L28 72M67 36L69 24L65 17M69 24L74 18"
              stroke="#c89d28"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}