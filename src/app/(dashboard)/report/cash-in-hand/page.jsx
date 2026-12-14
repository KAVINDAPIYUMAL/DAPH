"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import styles from "./cash-in-hand.module.css";

// TODO (Backend/API): Replace seed Cash In Hand Report records with ASP.NET Core GET endpoint
const INITIAL_CASH_IN_HAND_RECORDS = [
  {
    id: 1,
    startDate: "2026/12/14",
    accountType: "Sub Imprest Account",
    totalReceipt: 0,
    utilizedReceipt: 0,
    remainingReceipt: 0,
    utilizedPercentage: "NaN%",
  },
  {
    id: 2,
    startDate: "2026/12/15",
    accountType: "Commercial Advance Account",
    totalReceipt: 250000,
    utilizedReceipt: 150000,
    remainingReceipt: 100000,
    utilizedPercentage: "60.00%",
  },
];

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const MONTH_SHORT_NAMES = [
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

function getTodayFormattedYmd() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function parseYmdDate(value) {
  const fallback = new Date(2026, 11, 14);
  if (!value || typeof value !== "string") return fallback;
  const parts = value.trim().split("/");
  if (parts.length !== 3) return fallback;
  const year = Number.parseInt(parts[0], 10);
  const month = Number.parseInt(parts[1], 10);
  const day = Number.parseInt(parts[2], 10);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return fallback;
  }
  const parsed = new Date(year, month - 1, day);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function formatYmdDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

export default function CashInHandReportPage() {
  const [startDate, setStartDate] = useState(getTodayFormattedYmd);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [viewMonthDate, setViewMonthDate] = useState(() =>
    parseYmdDate(getTodayFormattedYmd()),
  );
  const [hasViewed, setHasViewed] = useState(false);
  const [reportRows, setReportRows] = useState([]);
  const [statusFeedback, setStatusFeedback] = useState("");

  const datePickerContainerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        datePickerContainerRef.current &&
        !datePickerContainerRef.current.contains(event.target)
      ) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedDateObj = useMemo(() => parseYmdDate(startDate), [startDate]);

  const handleOpenCalendar = () => {
    setViewMonthDate(parseYmdDate(startDate));
    setIsCalendarOpen(true);
  };

  const handleStartDateInputChange = (e) => {
    const nextVal = e.target.value;
    setStartDate(nextVal);
    setStatusFeedback("");
  };

  const handleShiftMonth = (delta) => {
    setViewMonthDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  };

  const handleSelectDay = (dayDate) => {
    setStartDate(formatYmdDate(dayDate));
    setViewMonthDate(new Date(dayDate.getFullYear(), dayDate.getMonth(), 1));
    setIsCalendarOpen(false);
    setStatusFeedback("");
  };

  const handleClearDate = () => {
    setStartDate("");
    setIsCalendarOpen(false);
  };

  const handleSelectToday = () => {
    const today = new Date();
    setStartDate(formatYmdDate(today));
    setViewMonthDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setIsCalendarOpen(false);
  };

  const calendarCells = useMemo(() => {
    const year = viewMonthDate.getFullYear();
    const month = viewMonthDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const startWeekday = firstDayOfMonth.getDay();
    const gridStartDate = new Date(year, month, 1 - startWeekday);

    const cells = [];
    for (let i = 0; i < 42; i += 1) {
      const cellDate = new Date(
        gridStartDate.getFullYear(),
        gridStartDate.getMonth(),
        gridStartDate.getDate() + i,
      );
      const isCurrentMonth = cellDate.getMonth() === month;
      const isSelected =
        cellDate.getFullYear() === selectedDateObj.getFullYear() &&
        cellDate.getMonth() === selectedDateObj.getMonth() &&
        cellDate.getDate() === selectedDateObj.getDate();

      cells.push({
        key: `${cellDate.getFullYear()}-${cellDate.getMonth()}-${cellDate.getDate()}`,
        date: cellDate,
        dayNumber: cellDate.getDate(),
        isCurrentMonth,
        isSelected,
      });
    }
    return cells;
  }, [viewMonthDate, selectedDateObj]);

  const handleViewReport = () => {
    setIsCalendarOpen(false);
    const trimmedDate = startDate.trim();

    if (!trimmedDate) {
      setStatusFeedback("Please select a Start Date.");
      return;
    }

    // TODO (Backend/API): Fetch Cash In Hand Report rows for trimmedDate from ASP.NET Core GET endpoint
    const matches = INITIAL_CASH_IN_HAND_RECORDS.filter(
      (item) => item.startDate === trimmedDate,
    );

    setHasViewed(true);
    setReportRows(matches);
    setStatusFeedback("");
  };

  const columns = useMemo(
    () => [
      { key: "accountType", label: "ACCOUNT TYPE" },
      { key: "totalReceipt", label: "TOTAL RECEIPT" },
      { key: "utilizedReceipt", label: "UTILIZED RECEIPT" },
      { key: "remainingReceipt", label: "REMAINING RECEIPT" },
      { key: "utilizedPercentage", label: "UTILIZED PERCENTAGE" },
    ],
    [],
  );

  const visibleTableData = useMemo(() => {
    if (!hasViewed) return [];
    return reportRows;
  }, [hasViewed, reportRows]);

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <PageHeader title="Cash In Hand Report" />

        <div className={styles.filterControlsRow}>
          <div className={styles.dateFieldGroup} ref={datePickerContainerRef}>
            <label htmlFor="cashInHandStartDate" className={styles.label}>
              Start Date
            </label>
            <input
              id="cashInHandStartDate"
              type="text"
              value={startDate}
              onFocus={handleOpenCalendar}
              onChange={handleStartDateInputChange}
              placeholder="YYYY/MM/DD"
              className={`${styles.dateInput} ${
                isCalendarOpen ? styles.dateInputFocused : ""
              }`}
            />

            {isCalendarOpen && (
              <div className={styles.calendarPopup}>
                <div className={styles.calendarTopBar}>
                  <button
                    type="button"
                    onClick={() => handleShiftMonth(-1)}
                    aria-label="Previous Month"
                    className={styles.calendarArrowBtn}
                  >
                    &laquo;
                  </button>
                  <span className={styles.calendarMonthTitle}>
                    {MONTH_SHORT_NAMES[viewMonthDate.getMonth()]}{" "}
                    {viewMonthDate.getFullYear()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleShiftMonth(1)}
                    aria-label="Next Month"
                    className={styles.calendarArrowBtn}
                  >
                    &raquo;
                  </button>
                </div>

                <div className={styles.calendarWeekRow}>
                  {WEEKDAY_LABELS.map((dayLabel) => (
                    <span key={dayLabel} className={styles.weekdayCell}>
                      {dayLabel}
                    </span>
                  ))}
                </div>

                <div className={styles.calendarDaysGrid}>
                  {calendarCells.map((cell) => (
                    <button
                      key={cell.key}
                      type="button"
                      onClick={() => handleSelectDay(cell.date)}
                      className={`${styles.dayButton} ${
                        !cell.isCurrentMonth ? styles.mutedDayButton : ""
                      } ${cell.isSelected ? styles.selectedDayButton : ""}`}
                    >
                      {cell.dayNumber}
                    </button>
                  ))}
                </div>

                <div className={styles.calendarBottomBar}>
                  <button
                    type="button"
                    onClick={handleClearDate}
                    className={styles.calendarActionLink}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleSelectToday}
                    className={styles.calendarActionLink}
                  >
                    Today
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleViewReport}
            className={styles.viewBtn}
          >
            View
          </button>
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableWrap}>
          <DataTable
            columns={columns}
            data={visibleTableData}
            emptyMessage="No data available in table"
            pageSize={10}
            showExportButtons={true}
            exportFormats={["excel"]}
            showEntriesDropdown={false}
            alwaysShowControls={true}
            exportFileName="cash-in-hand-report"
            pdfTitle="Department of Animal Production & Health - Cash In Hand Report"
          />
        </div>
      </div>
    </div>
  );
}
