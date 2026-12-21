"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import styles from "./all-payment.module.css";

// TODO (Backend/API): Replace seed All Payment Report records with ASP.NET Core GET endpoint
const INITIAL_PAYMENT_RECORDS = [
  {
    id: 1,
    paymentDate: "2026/03/18",
    voucherNo: "VCH-2026-0014",
    office: "Kandy Veterinary Range",
    paidTo: "Ceylon Feed & Agro Suppliers",
    serviceDescription: "Concentrate feed supply for dairy herd",
    cash: "0.00",
    cross: "85,000.00",
    total: "85,000.00",
    headOfService: "Livestock Feed & Nutrition",
    page: "1",
  },
  {
    id: 2,
    paymentDate: "2026/07/22",
    voucherNo: "VCH-2026-0049",
    office: "Anuradhapura Farm",
    paidTo: "R.M. Senanayake",
    serviceDescription: "Pasture maintenance and fencing repair",
    cash: "12,500.00",
    cross: "0.00",
    total: "12,500.00",
    headOfService: "Farm Maintenance",
    page: "1",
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
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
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
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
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

export default function AllPaymentReportPage() {
  const [startDate, setStartDate] = useState(DEFAULT_START_DATE);
  const [endDate, setEndDate] = useState(getTodayFormattedYmd);
  const [activePicker, setActivePicker] = useState(null);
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
    () => parseYmdDate(endDate, new Date(2026, 11, 14)),
    [endDate],
  );

  const handleOpenStartPicker = () => {
    setViewMonthDate(parseYmdDate(startDate, new Date(2026, 0, 1)));
    setActivePicker("start");
  };

  const handleOpenEndPicker = () => {
    setViewMonthDate(parseYmdDate(endDate, new Date(2026, 11, 14)));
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

    // TODO (Backend/API): Fetch All Payment Report rows between trimmedStart and trimmedEnd from ASP.NET Core GET endpoint
    const matches = INITIAL_PAYMENT_RECORDS.filter(
      (row) => row.paymentDate >= trimmedStart && row.paymentDate <= trimmedEnd,
    );

    setHasViewed(true);
    setReportRows(matches);
    setStatusFeedback("");
  };

  const columns = useMemo(
    () => [
      { key: "paymentDate", label: "DATE OF PAYMENT" },
      { key: "voucherNo", label: "NO OF VOUCHER" },
      { key: "office", label: "OFFICE" },
      { key: "paidTo", label: "TO WHOME PAID" },
      { key: "serviceDescription", label: "DESCRIPTION OF SERVICE" },
      { key: "cash", label: "CASH" },
      { key: "cross", label: "CROSS" },
      { key: "total", label: "TOTAL" },
      { key: "headOfService", label: "HEAD OF SERVICE" },
      { key: "page", label: "PAGE" },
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
        <PageHeader title="Farm Payment Report" />

        <div className={styles.filterControlsRow} ref={filterRowRef}>
          <div className={styles.dateFieldGroup}>
            <label htmlFor="allPaymentStartDate" className={styles.label}>
              Start Date
            </label>
            <input
              id="allPaymentStartDate"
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

          <div className={styles.dateFieldGroup}>
            <label htmlFor="allPaymentEndDate" className={styles.label}>
              End Date
            </label>
            <input
              id="allPaymentEndDate"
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
            exportFileName="all-payment-report"
            pdfTitle="Department of Animal Production & Health - All Payment Report"
          />
        </div>
      </div>
    </div>
  );
}
