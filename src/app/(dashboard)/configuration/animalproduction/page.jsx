"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import CompanyDetailsSelect from "@/components/CompanyDetailsSelect";
import styles from "./DailyProductsConfiguration.module.css";

const FARM_DETAILS_LIST = [];
const COLLECTION_POINTS_LIST = [];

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

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDateSlash(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
}

function parseDateSlash(str) {
  if (!str) return null;
  const parts = str.split("/");
  if (parts.length !== 3) return null;
  const y = Number(parts[0]);
  const m = Number(parts[1]) - 1;
  const d = Number(parts[2]);
  const dt = new Date(y, m, d);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function buildCalendarCells(viewYear, viewMonth) {
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  const startWeekday = firstDayOfMonth.getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];

  for (let i = startWeekday - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const prevMonthDate = new Date(viewYear, viewMonth - 1, dayNum);
    cells.push({
      key: `prev-${dayNum}`,
      day: dayNum,
      date: prevMonthDate,
      isCurrentMonth: false,
    });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      key: `curr-${d}`,
      day: d,
      date: new Date(viewYear, viewMonth, d),
      isCurrentMonth: true,
    });
  }

  const remaining = 42 - cells.length;
  for (let n = 1; n <= remaining; n++) {
    const nextMonthDate = new Date(viewYear, viewMonth + 1, n);
    cells.push({
      key: `next-${n}`,
      day: n,
      date: nextMonthDate,
      isCurrentMonth: false,
    });
  }

  return cells;
}

function CalendarBox({ value, onSelectDate }) {
  const initialDate = parseDateSlash(value) || new Date(2026, 10, 30);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const selectedDate = parseDateSlash(value);
  const cells = buildCalendarCells(viewYear, viewMonth);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div
      className={styles.calendarPopup}
      role="dialog"
      aria-label="Choose date"
    >
      <div className={styles.calendarHeader}>
        <button
          type="button"
          className={styles.calendarNavBtn}
          onClick={handlePrevMonth}
          aria-label="Previous month"
        >
          &laquo;
        </button>
        <span className={styles.calendarMonthTitle}>
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          className={styles.calendarNavBtn}
          onClick={handleNextMonth}
          aria-label="Next month"
        >
          &raquo;
        </button>
      </div>

      <div className={styles.calendarWeekdays}>
        {WEEKDAYS.map((wd) => (
          <span key={wd} className={styles.weekdayLabel}>
            {wd}
          </span>
        ))}
      </div>

      <div className={styles.calendarDaysGrid}>
        {cells.map((cell) => {
          const isSelected =
            selectedDate &&
            cell.date.getFullYear() === selectedDate.getFullYear() &&
            cell.date.getMonth() === selectedDate.getMonth() &&
            cell.date.getDate() === selectedDate.getDate();

          return (
            <button
              key={cell.key}
              type="button"
              className={`${styles.dayBtn} ${
                !cell.isCurrentMonth ? styles.dayBtnOtherMonth : ""
              } ${isSelected ? styles.dayBtnSelected : ""}`}
              onClick={() => onSelectDate(formatDateSlash(cell.date))}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function DailyProductsConfigurationPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");

  // Farm Details searchable dropdown state
  const [selectedFarmDetail, setSelectedFarmDetail] = useState("");
  const [isFarmOpen, setIsFarmOpen] = useState(false);
  const [farmSearch, setFarmSearch] = useState("");
  const farmRef = useRef(null);

  const [selectedCollectionCompany, setSelectedCollectionCompany] = useState([]);
  const [selectedCollectionPoint, setSelectedCollectionPoint] = useState("");

  // Start Date & End Date calendar state
  const [startDate, setStartDate] = useState("2026/11/30");
  const [isStartCalOpen, setIsStartCalOpen] = useState(false);
  const startDateRef = useRef(null);

  const [endDate, setEndDate] = useState("");
  const [isEndCalOpen, setIsEndCalOpen] = useState(false);
  const endDateRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (farmRef.current && !farmRef.current.contains(event.target)) {
        setIsFarmOpen(false);
      }
      if (startDateRef.current && !startDateRef.current.contains(event.target)) {
        setIsStartCalOpen(false);
      }
      if (endDateRef.current && !endDateRef.current.contains(event.target)) {
        setIsEndCalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredFarms = FARM_DETAILS_LIST.filter((item) =>
    item.toLowerCase().includes(farmSearch.toLowerCase().trim())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="products-details-title"
      >
        <h1 id="products-details-title" className={styles.heading}>
          Products Details
        </h1>

        <form onSubmit={handleSubmit}>
          <div className={styles.filtersGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="vs-office-select" className={styles.label}>
                VS Office
              </label>
              <VsOfficeSelect
                id="vs-office-select"
                value={selectedVsOffice}
                onChange={setSelectedVsOffice}
              />
            </div>

            <div className={styles.fieldGroup} ref={farmRef}>
              <label htmlFor="farm-details-trigger" className={styles.label}>
                Farm Details
              </label>
              <div className={styles.dropdownWrapper}>
                <button
                  id="farm-details-trigger"
                  type="button"
                  className={`${styles.dropdownTrigger} ${
                    isFarmOpen ? styles.dropdownTriggerOpen : ""
                  }`}
                  onClick={() => setIsFarmOpen((prev) => !prev)}
                  aria-expanded={isFarmOpen}
                >
                  <span
                    className={
                      selectedFarmDetail
                        ? styles.selectedText
                        : styles.placeholderText
                    }
                  >
                    {selectedFarmDetail || "choose one of the following"}
                  </span>
                  <span className={styles.chevron} aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                {isFarmOpen && (
                  <div className={styles.dropdownMenu}>
                    <input
                      type="text"
                      className={styles.searchInput}
                      value={farmSearch}
                      onChange={(e) => setFarmSearch(e.target.value)}
                      aria-label="Search Farm Details"
                      autoFocus
                    />

                    {filteredFarms.length > 0 && (
                      <div className={styles.optionsList}>
                        {filteredFarms.map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`${styles.optionItem} ${
                              selectedFarmDetail === item
                                ? styles.optionItemActive
                                : ""
                            }`}
                            onClick={() => {
                              setSelectedFarmDetail(item);
                              setIsFarmOpen(false);
                            }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <CompanyDetailsSelect
              id="collection-company-select"
              label="Collection Company"
              value={selectedCollectionCompany}
              onChange={setSelectedCollectionCompany}
              multiple={true}
            />

            <div className={styles.fieldGroup}>
              <label
                htmlFor="collection-points-select"
                className={styles.label}
              >
                Collection Points
              </label>
              <select
                id="collection-points-select"
                className={`${styles.selectInput} ${
                  selectedCollectionPoint ? styles.selectInputHasValue : ""
                }`}
                value={selectedCollectionPoint}
                onChange={(e) => setSelectedCollectionPoint(e.target.value)}
              >
                <option value="">choose one of the following</option>
                {COLLECTION_POINTS_LIST.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.datesRow}>
            <div className={styles.fieldGroup} ref={startDateRef}>
              <label htmlFor="start-date" className={styles.label}>
                Start Date
              </label>
              <input
                id="start-date"
                type="text"
                readOnly
                className={styles.dateInput}
                value={startDate}
                onClick={() => {
                  setIsStartCalOpen((prev) => !prev);
                  setIsEndCalOpen(false);
                }}
              />
              {isStartCalOpen && (
                <CalendarBox
                  value={startDate}
                  onSelectDate={(picked) => {
                    setStartDate(picked);
                    setIsStartCalOpen(false);
                  }}
                />
              )}
            </div>

            <div className={styles.fieldGroup} ref={endDateRef}>
              <label htmlFor="end-date" className={styles.label}>
                End Date
              </label>
              <input
                id="end-date"
                type="text"
                readOnly
                className={styles.dateInput}
                placeholder="End Date"
                value={endDate}
                onClick={() => {
                  setIsEndCalOpen((prev) => !prev);
                  setIsStartCalOpen(false);
                }}
              />
              {isEndCalOpen && (
                <CalendarBox
                  value={endDate || startDate}
                  onSelectDate={(picked) => {
                    setEndDate(picked);
                    setIsEndCalOpen(false);
                  }}
                />
              )}
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Anmimal type</th>
                  <th scope="col">Product</th>
                  <th scope="col">Active</th>
                  <th scope="col">Production</th>
                  <th scope="col">Sell</th>
                  <th scope="col">Usage</th>
                  <th scope="col">By Products</th>
                  <th scope="col">Units</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>

          <div className={styles.footerActions}>
            <button type="submit" className={styles.submitBtn}>
              Submit
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}