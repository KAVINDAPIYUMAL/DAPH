"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import DisasterSelect from "@/components/DisasterSelect";
import AnimalDistributionChart from "@/components/AnimalDistributionChart";
import styles from "./disasterdata.module.css";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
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

function formatSlashDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function parseSlashDate(value) {
  const parts = (value || "").split("/");
  if (parts.length === 3) {
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const parsed = new Date(year, month, day);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date(2026, 0, 1);
}

function getCalendarCells(viewYear, viewMonth) {
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const dateObj = new Date(viewYear, viewMonth - 1, dayNum);
    cells.push({
      key: `prev-${dayNum}`,
      dayNum,
      isCurrentMonth: false,
      dateStr: formatSlashDate(dateObj),
    });
  }

  for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    const dateObj = new Date(viewYear, viewMonth, dayNum);
    cells.push({
      key: `curr-${dayNum}`,
      dayNum,
      isCurrentMonth: true,
      dateStr: formatSlashDate(dateObj),
    });
  }

  let nextDayNum = 1;
  while (cells.length % 7 !== 0) {
    const dateObj = new Date(viewYear, viewMonth + 1, nextDayNum);
    cells.push({
      key: `next-${nextDayNum}`,
      dayNum: nextDayNum,
      isCurrentMonth: false,
      dateStr: formatSlashDate(dateObj),
    });
    nextDayNum += 1;
  }

  return cells;
}

function DatePickerField({ id, label, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const initialDate = parseSlashDate(value);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleToggleCalendar = () => {
    if (!isOpen) {
      const parsed = parseSlashDate(value);
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
    setIsOpen((prev) => !prev);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells = getCalendarCells(viewYear, viewMonth);

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.datePickerWrapper}>
        <input
          id={id}
          type="text"
          readOnly
          value={value}
          onClick={handleToggleCalendar}
          className={`${styles.input} ${styles.dateInput} ${
            isOpen ? styles.dateInputActive : ""
          }`}
        />

        {isOpen && (
          <div className={styles.calendarPopup}>
            <div className={styles.calendarHeader}>
              <button
                type="button"
                onClick={handlePrevMonth}
                className={styles.navBtn}
                aria-label="Previous month"
              >
                &laquo;
              </button>
              <span className={styles.monthTitle}>
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className={styles.navBtn}
                aria-label="Next month"
              >
                &raquo;
              </button>
            </div>

            <div className={styles.weekdaysRow}>
              {WEEKDAYS.map((day) => (
                <span key={day} className={styles.weekdayCell}>
                  {day}
                </span>
              ))}
            </div>

            <div className={styles.daysGrid}>
              {cells.map((cell) => {
                const isSelected = cell.dateStr === value;
                return (
                  <button
                    key={cell.key}
                    type="button"
                    onClick={() => {
                      onChange(cell.dateStr);
                      setIsOpen(false);
                    }}
                    className={`${styles.dayCell} ${
                      !cell.isCurrentMonth ? styles.outsideDay : ""
                    } ${isSelected ? styles.selectedDay : ""}`}
                  >
                    {cell.dayNum}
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

export default function DisasterDataPage() {
  const [vsOffice, setVsOffice] = useState("");
  const [selectedDisasters, setSelectedDisasters] = useState([]);
  const [startDate, setStartDate] = useState("2026/01/01");
  const [endDate, setEndDate] = useState("2026/11/29");
  const [disasterRows, setDisasterRows] = useState([]);

  const handleViewData = () => {
    // Backend / API data fetching will be hooked up here later
    setDisasterRows([]);
  };

  return (
    <div className={styles.pageContainer}>
      {/* Disaster Dashboard Filter Card */}
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Disaster Dashboard</h1>

        <div className={styles.filterGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vsOffice" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect value={vsOffice} onChange={setVsOffice} />
          </div>

          <DisasterSelect
            value={selectedDisasters}
            onChange={setSelectedDisasters}
          />

          <DatePickerField
            id="startDate"
            label="Start date"
            value={startDate}
            onChange={setStartDate}
          />

          <DatePickerField
            id="endDate"
            label="End date"
            value={endDate}
            onChange={setEndDate}
          />

          <div className={styles.actionGroup}>
            <button
              type="button"
              onClick={handleViewData}
              className={styles.viewDataBtn}
            >
              View data
            </button>
          </div>
        </div>
      </section>

      {/* Disaster Distribution Card */}
      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Disaster Distribution</h2>
        <AnimalDistributionChart />
      </section>

      {/* Detail Disaster list Card */}
      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Detail Disaster list</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Disaster id</th>
                <th>Farm Reference</th>
                <th>Name</th>
                <th>Effected Date</th>
                <th>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {disasterRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={5} className={styles.emptyCell} />
                </tr>
              ) : (
                disasterRows.map((row) => (
                  <tr key={row.disasterId}>
                    <td>{row.disasterId}</td>
                    <td>{row.farmReference}</td>
                    <td>{row.name}</td>
                    <td>{row.effectedDate}</td>
                    <td>{row.currentStatus}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}