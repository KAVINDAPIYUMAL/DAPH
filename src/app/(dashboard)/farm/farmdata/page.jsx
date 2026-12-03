"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import AnimalDistributionChart from "@/components/AnimalDistributionChart";
import styles from "./farm-data.module.css";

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

export default function FarmDataPage() {
  const [vsOffice, setVsOffice] = useState("");
  const [farmDetail, setFarmDetail] = useState("");
  const [startDate, setStartDate] = useState("2026/01/01");
  const [endDate, setEndDate] = useState("2026/11/28");
  const [farmRows, setFarmRows] = useState([]);

  const handleViewData = () => {
    // Backend / API data fetching will be hooked up here later
    setFarmRows([]);
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Farm Dashboard</h1>

        <div className={styles.filterGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vsOffice" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect value={vsOffice} onChange={setVsOffice} />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="farmDetail" className={styles.label}>
              Farm Details
            </label>
            <select
              id="farmDetail"
              value={farmDetail}
              onChange={(e) => setFarmDetail(e.target.value)}
              className={styles.select}
            >
              <option value="">choose one of the following</option>
            </select>
          </div>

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

      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Animal distribution</h2>
        <AnimalDistributionChart />
      </section>

      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Animal Capacity</h2>
        <div className={styles.capacityDivider} />
      </section>

      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Detail farm list</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>farm id</th>
                <th>Registration</th>
                <th>VS Office</th>
                <th>Name</th>
                <th>NIC</th>
                <th>Farm Status</th>
              </tr>
            </thead>
            <tbody>
              {farmRows.length === 0 ? (
                <tr className={styles.emptyRow}>
                  <td colSpan={6} className={styles.emptyCell} />
                </tr>
              ) : (
                farmRows.map((row) => (
                  <tr key={row.farmId}>
                    <td>{row.farmId}</td>
                    <td>{row.registration}</td>
                    <td>{row.vsOffice}</td>
                    <td>{row.name}</td>
                    <td>{row.nic}</td>
                    <td>{row.farmStatus}</td>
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