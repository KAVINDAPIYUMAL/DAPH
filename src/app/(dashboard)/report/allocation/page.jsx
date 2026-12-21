"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import styles from "./allocation.module.css";

// TODO (Backend/API): Replace seed Allocation Report records with ASP.NET Core GET endpoint
const INITIAL_ALLOCATION_RECORDS = [
  {
    id: 1,
    allocationDate: "2026/02/10",
    subVote: "1205-1",
    totalAllocation: 15000,
    utilizedAllocation: 0,
    remainingAllocation: 15000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 2,
    allocationDate: "2026/02/14",
    subVote: "1304-1",
    totalAllocation: 50000,
    utilizedAllocation: 0,
    remainingAllocation: 50000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 3,
    allocationDate: "2026/03/01",
    subVote: "1302-1",
    totalAllocation: 300000,
    utilizedAllocation: 0,
    remainingAllocation: 300000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 4,
    allocationDate: "2026/03/05",
    subVote: "1303-1",
    totalAllocation: 300000,
    utilizedAllocation: 0,
    remainingAllocation: 300000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 5,
    allocationDate: "2026/03/12",
    subVote: "1404-1",
    totalAllocation: 300000,
    utilizedAllocation: 0,
    remainingAllocation: 300000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 6,
    allocationDate: "2026/04/02",
    subVote: "1203-1",
    totalAllocation: 500000,
    utilizedAllocation: 0,
    remainingAllocation: 500000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 7,
    allocationDate: "2026/04/18",
    subVote: "1403-1",
    totalAllocation: 1600000,
    utilizedAllocation: 0,
    remainingAllocation: 1600000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 8,
    allocationDate: "2026/05/09",
    subVote: "1201-1",
    totalAllocation: 1900000,
    utilizedAllocation: 0,
    remainingAllocation: 1900000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 9,
    allocationDate: "2026/06/01",
    subVote: "1301-1",
    totalAllocation: 3233000,
    utilizedAllocation: 0,
    remainingAllocation: 3233000,
    utilizedPercentage: "0.00%",
  },
  {
    id: 10,
    allocationDate: "2026/06/15",
    subVote: "1401-1",
    totalAllocation: 3480000,
    utilizedAllocation: 0,
    remainingAllocation: 3480000,
    utilizedPercentage: "0.00%",
  },
];

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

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

const DEFAULT_START_DATE = "2026/01/01";

function getTodayFormattedYmd() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
}

function parseYmdDate(value, fallbackDate) {
  if (!value || typeof value !== "string") return fallbackDate;
  const parts = value.trim().split("/");
  if (parts.length !== 3) return fallbackDate;
  const year = Number.parseInt(parts[0], 10);
  const month = Number.parseInt(parts[1], 10);
  const day = Number.parseInt(parts[2], 10);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return fallbackDate;
  }
  const parsed = new Date(year, month - 1, day);
  return Number.isNaN(parsed.getTime()) ? fallbackDate : parsed;
}

function formatYmdDate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
}

function buildCalendarCells(viewMonthDate, selectedDateObj) {
  const year = viewMonthDate.getFullYear();
  const month = viewMonthDate.getMonth();
  const startWeekday = new Date(year, month, 1).getDay();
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
}

export default function AllocationReportPage() {
  const [startDate, setStartDate] = useState(DEFAULT_START_DATE);
  const [endDate, setEndDate] = useState(getTodayFormattedYmd);
  const [activePicker, setActivePicker] = useState(null); // "start" | "end" | null
  const [viewMonthDate, setViewMonthDate] = useState(() =>
    parseYmdDate(DEFAULT_START_DATE, new Date(2026, 0, 1)),
  );
  const [hasViewed, setHasViewed] = useState(false);
  const [reportRows, setReportRows] = useState([]);
  const [statusFeedback, setStatusFeedback] = useState("");

  const filterRowRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        filterRowRef.current &&
        !filterRowRef.current.contains(event.target)
      ) {
        setActivePicker(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedStartObj = useMemo(
    () => parseYmdDate(startDate, new Date(2026, 0, 1)),
    [startDate],
  );
  const selectedEndObj = useMemo(
    () => parseYmdDate(endDate, new Date(2026, 11, 21)),
    [endDate],
  );

  const handleOpenStartPicker = () => {
    setViewMonthDate(parseYmdDate(startDate, new Date(2026, 0, 1)));
    setActivePicker("start");
  };

  const handleOpenEndPicker = () => {
    setViewMonthDate(parseYmdDate(endDate, new Date(2026, 11, 21)));
    setActivePicker("end");
  };

  const handleShiftMonth = (delta) => {
    setViewMonthDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  };

  const handleSelectDay = (dayDate) => {
    const formatted = formatYmdDate(dayDate);
    if (activePicker === "start") {
      setStartDate(formatted);
    } else if (activePicker === "end") {
      setEndDate(formatted);
    }
    setViewMonthDate(new Date(dayDate.getFullYear(), dayDate.getMonth(), 1));
    setActivePicker(null);
    setStatusFeedback("");
  };

  const handleClearActiveDate = () => {
    if (activePicker === "start") {
      setStartDate("");
    } else if (activePicker === "end") {
      setEndDate("");
    }
    setActivePicker(null);
  };

  const handleSelectTodayForActiveDate = () => {
    const today = new Date();
    const formattedToday = formatYmdDate(today);
    if (activePicker === "start") {
      setStartDate(formattedToday);
    } else if (activePicker === "end") {
      setEndDate(formattedToday);
    }
    setViewMonthDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setActivePicker(null);
    setStatusFeedback("");
  };

  const calendarCells = useMemo(() => {
    const targetSelected =
      activePicker === "end" ? selectedEndObj : selectedStartObj;
    return buildCalendarCells(viewMonthDate, targetSelected);
  }, [activePicker, viewMonthDate, selectedStartObj, selectedEndObj]);

  const handleViewReport = () => {
    setActivePicker(null);
    const trimmedStart = startDate.trim();
    const trimmedEnd = endDate.trim();

    if (!trimmedStart || !trimmedEnd) {
      setStatusFeedback("Please select both Start Date and End Date.");
      return;
    }

    // TODO (Backend/API): Fetch Allocation Report rows between trimmedStart and trimmedEnd from ASP.NET Core GET endpoint
    const matches = INITIAL_ALLOCATION_RECORDS.filter(
      (row) =>
        row.allocationDate >= trimmedStart && row.allocationDate <= trimmedEnd,
    );

    setHasViewed(true);
    setReportRows(matches);
    setStatusFeedback("");
  };

  const columns = useMemo(
    () => [
      { key: "subVote", label: "SUB VOTE" },
      { key: "totalAllocation", label: "TOTAL ALLOCATION" },
      { key: "utilizedAllocation", label: "UTILIZED ALLOCATION" },
      { key: "remainingAllocation", label: "REMAINING ALLOCATION" },
      { key: "utilizedPercentage", label: "UTILIZED PERCENTAGE" },
    ],
    [],
  );

  const visibleData = useMemo(() => {
    if (!hasViewed) return [];
    return reportRows;
  }, [hasViewed, reportRows]);

  return (
    <div className={styles.pageStack}>
      <div className={styles.mainCard}>
        <PageHeader title="Allocation Report" />

        <div className={styles.filterControlsRow} ref={filterRowRef}>
          {/* Start Date */}
          <div className={styles.dateFieldGroup}>
            <label htmlFor="allocationStartDate" className={styles.label}>
              Start Date
            </label>
            <input
              id="allocationStartDate"
              type="text"
              value={startDate}
              onFocus={handleOpenStartPicker}
              onChange={(e) => {
                setStartDate(e.target.value);
                setStatusFeedback("");
              }}
              placeholder="YYYY/MM/DD"
              className={`${styles.dateInput} ${
                activePicker === "start" ? styles.dateInputFocused : ""
              }`}
            />

            {activePicker === "start" && (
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
                    {MONTH_NAMES[viewMonthDate.getMonth()]}{" "}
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
                    onClick={handleClearActiveDate}
                    className={styles.calendarActionLink}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleSelectTodayForActiveDate}
                    className={styles.calendarActionLink}
                  >
                    Today
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* End Date */}
          <div className={styles.dateFieldGroup}>
            <label htmlFor="allocationEndDate" className={styles.label}>
              End Date
            </label>
            <input
              id="allocationEndDate"
              type="text"
              value={endDate}
              onFocus={handleOpenEndPicker}
              onChange={(e) => {
                setEndDate(e.target.value);
                setStatusFeedback("");
              }}
              placeholder="YYYY/MM/DD"
              className={`${styles.dateInput} ${
                activePicker === "end" ? styles.dateInputFocused : ""
              }`}
            />

            {activePicker === "end" && (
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
                    {MONTH_NAMES[viewMonthDate.getMonth()]}{" "}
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
                    onClick={handleClearActiveDate}
                    className={styles.calendarActionLink}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleSelectTodayForActiveDate}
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
            data={visibleData}
            emptyMessage="No data available in table"
            pageSize={10}
            showExportButtons={true}
            exportFormats={["excel"]}
            showEntriesDropdown={false}
            alwaysShowControls={true}
            exportFileName="allocation-report"
            pdfTitle="Department of Animal Production & Health - Allocation Report"
          />
        </div>
      </div>
    </div>
  );
}
