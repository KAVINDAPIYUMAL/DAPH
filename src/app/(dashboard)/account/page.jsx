"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./account-dashboard.module.css";

const ACCOUNT_TYPES = [
  "CAPEX BUDGET",
  "OPEX BUDGET",
  "DEPOSIT PAYMENT - GUARANTEED DEPOSIT",
  "DEPOSIT PAYMENT - TENDER DEPOSIT",
  "DEPOSIT PAYMENT - OTHER",
  "COMMERCIAL ADVANCE PAYMENT",
  "PUBLIC ADVANCE PAYMENT",
  "TEMPORARY PAYMENT",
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
  "N/A N/A",
  "MINNERIYA VETERINARY SURGEON OFFICE",
  "POLONNARUWA VETERINARY HOSPITAL",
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
const Y_TICKS = [1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0];

function formatSlashDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function parseSlashDate(str) {
  if (!str) return new Date(2026, 10, 13);
  const parts = str.split("/").map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(2026, 10, 13);
}

function computeSubVoteData({ accountType, startDate, endDate, selectedLocations }) {
  const seedText = `${accountType || "DEFAULT"}|${startDate}|${endDate}|${selectedLocations.join(",")}`;
  let hash = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    hash = (hash * 31 + seedText.charCodeAt(i)) % 100000;
  }

  const locationBoost =
    selectedLocations.length > 0
      ? Math.min(0.22, selectedLocations.length * 0.015)
      : 0;

  const remainingRatio = Math.min(
    0.92,
    Math.max(0.32, 0.48 + ((hash % 35) / 100) + locationBoost * 0.5)
  );
  const paidRatio = Math.min(
    0.85,
    Math.max(0.18, 0.24 + (((hash >> 3) % 30) / 100) + locationBoost * 0.35)
  );

  return {
    remaining: Number(remainingRatio.toFixed(2)),
    paid: Number(paidRatio.toFixed(2)),
  };
}

function AccountTypeSelect({ id, label, value, onChange, options }) {
  const [isOpen, setIsOpen] = useState(false);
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

  return (
    <div className={styles.fieldGroup} ref={wrapRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <button
          id={id}
          type="button"
          className={`${styles.selectBoxBtn} ${isOpen ? styles.focusBlue : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={value ? styles.valueText : styles.placeholderText}>
            {value || "Nothing Selected"}
          </span>
          <span className={styles.caret} aria-hidden="true">
            ▼
          </span>
        </button>

        {isOpen && (
          <ul className={styles.accountDropdown} role="listbox">
            {options.map((opt) => {
              const active = value === opt;
              return (
                <li
                  key={opt}
                  role="option"
                  aria-selected={active}
                  className={`${styles.accountOption} ${
                    active ? styles.accountOptionActive : ""
                  }`}
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                  }}
                >
                  {opt}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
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

function LocationMultiSelect({
  id,
  label,
  options,
  selectedLocations,
  onChangeLocations,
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
    return options.filter((loc) => loc.toLowerCase().includes(q));
  }, [options, query]);

  const toggleItem = (loc) => {
    const next = selectedLocations.includes(loc)
      ? selectedLocations.filter((item) => item !== loc)
      : [...selectedLocations, loc];
    onChangeLocations(next);
  };

  const handleSelectAll = () => {
    const merged = Array.from(new Set([...selectedLocations, ...filtered]));
    onChangeLocations(merged);
  };

  const handleDeselectAll = () => {
    if (!query.trim()) {
      onChangeLocations([]);
      return;
    }
    const filteredSet = new Set(filtered);
    onChangeLocations(selectedLocations.filter((item) => !filteredSet.has(item)));
  };

  const displaySummary =
    selectedLocations.length === 0
      ? "choose one of the followin"
      : `${selectedLocations.length} location(s) selected`;

  return (
    <div className={styles.fieldGroup} ref={wrapRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.pickerBox}>
        <button
          id={id}
          type="button"
          className={`${styles.locationBtn} ${isOpen ? styles.focusBlue : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          title={selectedLocations.join(", ")}
        >
          <span
            className={
              selectedLocations.length === 0
                ? styles.placeholderText
                : styles.valueText
            }
          >
            {displaySummary}
          </span>
          <span className={styles.caret} aria-hidden="true">
            ▼
          </span>
        </button>

        {isOpen && (
          <div className={styles.locationPopup}>
            <div className={styles.locationSearchWrap}>
              <input
                type="text"
                className={styles.locationSearchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label="Search location"
              />
            </div>

            <div className={styles.locationActionBar}>
              <button
                type="button"
                className={styles.locationActionBtn}
                onClick={handleSelectAll}
              >
                Select All
              </button>
              <button
                type="button"
                className={styles.locationActionBtn}
                onClick={handleDeselectAll}
              >
                Deselect All
              </button>
            </div>

            <ul className={styles.locationList} role="listbox">
              {filtered.length === 0 ? (
                <li className={styles.locationEmpty}>No locations found</li>
              ) : (
                filtered.map((loc) => {
                  const isChecked = selectedLocations.includes(loc);
                  return (
                    <li
                      key={loc}
                      role="option"
                      aria-selected={isChecked}
                      className={`${styles.locationItem} ${
                        isChecked ? styles.locationItemSelected : ""
                      }`}
                      onClick={() => toggleItem(loc)}
                    >
                      <span>{loc}</span>
                      {isChecked && (
                        <span className={styles.tickMark} aria-hidden="true">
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

export default function AccountDashboardPage() {
  const [accountType, setAccountType] = useState("");
  const [startDate, setStartDate] = useState("2026/01/01");
  const [endDate, setEndDate] = useState("2026/11/30");
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [sortAsc, setSortAsc] = useState(true);
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [subVoteChart, setSubVoteChart] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const chartValues = computeSubVoteData({
      accountType,
      startDate,
      endDate,
      selectedLocations,
    });

    setSubVoteChart(chartValues);
    setSubmittedSummary({
      accountType: accountType || "Nothing Selected",
      startDate,
      endDate,
      locationsCount: selectedLocations.length,
    });
  };

  const handleReset = () => {
    setSubVoteChart(null);
    setSubmittedSummary(null);
  };

  return (
    <div className={styles.pageContainer}>
      {/* Top Filter Card */}
      <form className={styles.filterCard} onSubmit={handleSubmit}>
        <div className={styles.filterGrid}>
          <AccountTypeSelect
            id="accountTypeSelect"
            label="Account Type"
            value={accountType}
            onChange={setAccountType}
            options={ACCOUNT_TYPES}
          />

          <DatePickerField
            id="accountStartDate"
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />

          <DatePickerField
            id="accountEndDate"
            label="End Date"
            value={endDate}
            onChange={setEndDate}
          />

          <LocationMultiSelect
            id="accountLocationSelect"
            label="Location"
            options={LOCATIONS}
            selectedLocations={selectedLocations}
            onChangeLocations={setSelectedLocations}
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

        {submittedSummary && (
          <div className={styles.appliedBanner}>
            <span>
              Filter applied: <strong>{submittedSummary.accountType}</strong> |{" "}
              <strong>{submittedSummary.startDate}</strong> –{" "}
              <strong>{submittedSummary.endDate}</strong> | Locations:{" "}
              <strong>{submittedSummary.locationsCount}</strong>
            </span>
            <button
              type="button"
              className={styles.clearBannerBtn}
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        )}
      </form>

      {/* Sub Vote & Input Source Type Row */}
      <section className={styles.twoColSection}>
        <div className={styles.panelCard}>
          <h2 className={styles.panelHeading}>Sub Vote</h2>

          <div className={styles.chartArea}>
            <div className={styles.plotContainer}>
              <div className={styles.yAxisCol}>
                {Y_TICKS.map((tick) => (
                  <div key={tick} className={styles.yTickRow}>
                    <span className={styles.yTickLabel}>
                      {tick === 0 ? "0" : tick.toFixed(1)}
                    </span>
                    <span className={styles.gridLine} />
                  </div>
                ))}
              </div>

              {subVoteChart && (
                <div className={styles.barsOverlay} aria-label="Sub Vote chart bars">
                  <div className={styles.barGroup}>
                    <div
                      className={`${styles.barColumn} ${styles.remainingBar}`}
                      style={{ height: `${subVoteChart.remaining * 100}%` }}
                      title={`Remaining: ${subVoteChart.remaining}`}
                    >
                      <span className={styles.barValueTag}>
                        {subVoteChart.remaining}
                      </span>
                    </div>
                    <span className={styles.barAxisLabel}>Remaining</span>
                  </div>

                  <div className={styles.barGroup}>
                    <div
                      className={`${styles.barColumn} ${styles.paidBar}`}
                      style={{ height: `${subVoteChart.paid * 100}%` }}
                      title={`Paid: ${subVoteChart.paid}`}
                    >
                      <span className={styles.barValueTag}>
                        {subVoteChart.paid}
                      </span>
                    </div>
                    <span className={styles.barAxisLabel}>Paid</span>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.legendCol}>
              <div className={styles.legendItem}>
                <span
                  className={`${styles.legendSwatch} ${styles.remainingSwatch}`}
                />
                <span className={styles.legendText}>Remaining</span>
              </div>
              <div className={styles.legendItem}>
                <span className={`${styles.legendSwatch} ${styles.paidSwatch}`} />
                <span className={styles.legendText}>Paid</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.panelCard}>
          <h2 className={styles.panelHeading}>Input Source Type</h2>
        </div>
      </section>

      {/* VS Wise Expenditure Row */}
      <section className={styles.twoColSection}>
        <div className={styles.vsHeaderCard}>
          <h2 className={styles.panelHeading}>VS Wise Expenditure</h2>
        </div>

        <div className={styles.vsTableCard}>
          <h2 className={styles.panelHeading}>VS Wise Expenditure</h2>

          <table className={styles.expTable}>
            <thead>
              <tr>
                <th className={styles.expTh}>
                  <button
                    type="button"
                    className={styles.sortHeaderBtn}
                    onClick={() => setSortAsc((prev) => !prev)}
                  >
                    <span>VS</span>
                    <span className={styles.sortArrows} aria-hidden="true">
                      {sortAsc ? "▲▼" : "▼▲"}
                    </span>
                  </button>
                </th>
                <th className={styles.expTh}>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={2} className={styles.emptyTableTd}>
                  No data available in table
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Summary Strip Card */}
      <section className={styles.bottomStripCard} aria-hidden="true" />

      {/* Footer */}
      <footer className={styles.pageFooter}>
        Powered by Sri Lanka Telecom
      </footer>
    </div>
  );
}