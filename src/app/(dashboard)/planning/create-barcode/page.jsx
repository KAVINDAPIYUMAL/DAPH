"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import styles from "./create-barcode.module.css";

// TODO (Backend/API): Replace test references with ASP.NET Core GET endpoint filtered by startDate & endDate
const TEST_BARCODE_REFERENCES = [
  {
    value: "DCR/2026/001",
    label: "DCR/2026/001",
    createdDate: "2026/11/15",
  },
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseYMD(str) {
  const parts = String(str || "").split("/");
  if (parts.length === 3) {
    const y = Number(parts[0]);
    const m = Number(parts[1]) - 1;
    const d = Number(parts[2]);
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
      const candidate = new Date(y, m, d);
      if (
        candidate.getFullYear() === y &&
        candidate.getMonth() === m &&
        candidate.getDate() === d
      ) {
        return candidate;
      }
    }
  }
  return new Date(2026, 10, 1);
}

function formatYMD(dateObj) {
  const y = String(dateObj.getFullYear()).padStart(4, "0");
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function getDecadeStartForYear(yr) {
  return Math.floor(yr / 10) * 10;
}

function buildDecadeYears(decadeStart) {
  const items = [];
  for (let offset = -1; offset <= 10; offset += 1) {
    const yr = decadeStart + offset;
    items.push({
      year: yr,
      label: String(yr),
      muted: offset === -1 || offset === 10,
    });
  }
  return items;
}

function buildMonthDays(year, month) {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i -= 1) {
    const dayNum = daysInPrevMonth - i;
    cells.push({
      dateStr: formatYMD(new Date(year, month - 1, dayNum)),
      day: dayNum,
      muted: true,
    });
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      dateStr: formatYMD(new Date(year, month, d)),
      day: d,
      muted: false,
    });
  }

  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d += 1) {
    cells.push({
      dateStr: formatYMD(new Date(year, month + 1, d)),
      day: d,
      muted: true,
    });
  }

  return cells;
}

export default function CreateBarcodePage() {
  const [startDate, setStartDate] = useState("2026/11/01");
  const [endDate, setEndDate] = useState("2026/11/30");
  const [selectedReference, setSelectedReference] = useState("");
  const [feedback, setFeedback] = useState("");

  // openPicker: "start" | "end" | null; pickerMode: "decade" | "month" | "day"
  const [openPicker, setOpenPicker] = useState(null);
  const [pickerMode, setPickerMode] = useState("decade");
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(10); // 10 = Nov
  const [decadeStart, setDecadeStart] = useState(2020);
  const [dateSearchQuery, setDateSearchQuery] = useState("");

  const startPickerRef = useRef(null);
  const endPickerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const insideStart =
        startPickerRef.current && startPickerRef.current.contains(event.target);
      const insideEnd =
        endPickerRef.current && endPickerRef.current.contains(event.target);

      if (!insideStart && !insideEnd) {
        setOpenPicker(null);
        setDateSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const openPickerFor = (which) => {
    const currentStr = which === "start" ? startDate : endDate;
    const parsed = parseYMD(currentStr);
    const yr = parsed.getFullYear();
    setViewYear(yr);
    setViewMonth(parsed.getMonth());
    setDecadeStart(getDecadeStartForYear(yr));
    setPickerMode("decade");
    setOpenPicker(which);
  };

  const handleManualDateChange = (which, rawValue) => {
    if (which === "start") {
      setStartDate(rawValue);
    } else {
      setEndDate(rawValue);
    }
    setDateSearchQuery(rawValue);

    const normalized = rawValue.replace(/-/g, "/").trim();
    const parts = normalized.split("/");
    if (parts.length === 3 && parts[0].length === 4) {
      const y = Number(parts[0]);
      const m = Number(parts[1]) - 1;
      const d = Number(parts[2]);
      const testDate = new Date(y, m, d);
      if (
        !Number.isNaN(y) &&
        m >= 0 &&
        m <= 11 &&
        d >= 1 &&
        testDate.getFullYear() === y &&
        testDate.getMonth() === m &&
        testDate.getDate() === d
      ) {
        setViewYear(y);
        setViewMonth(m);
        setDecadeStart(getDecadeStartForYear(y));
      }
    } else if (
      parts[0] &&
      parts[0].length === 4 &&
      !Number.isNaN(Number(parts[0]))
    ) {
      const y = Number(parts[0]);
      setViewYear(y);
      setDecadeStart(getDecadeStartForYear(y));
    }
  };

  const handleHeaderPrev = () => {
    if (pickerMode === "decade") {
      setDecadeStart((d) => d - 10);
    } else if (pickerMode === "month") {
      setViewYear((y) => y - 1);
    } else {
      if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else {
        setViewMonth((m) => m - 1);
      }
    }
  };

  const handleHeaderNext = () => {
    if (pickerMode === "decade") {
      setDecadeStart((d) => d + 10);
    } else if (pickerMode === "month") {
      setViewYear((y) => y + 1);
    } else {
      if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth((m) => m + 1);
      }
    }
  };

  const handlePickYear = (yr) => {
    setViewYear(yr);
    setPickerMode("month");
  };

  const handlePickMonth = (monthIdx) => {
    setViewMonth(monthIdx);
    setPickerMode("day");
  };

  const handlePickDay = (which, dateStr) => {
    if (which === "start") {
      setStartDate(dateStr);
    } else {
      setEndDate(dateStr);
    }
    setOpenPicker(null);
    setDateSearchQuery("");
  };

  const decadeYears = useMemo(
    () => buildDecadeYears(decadeStart),
    [decadeStart],
  );

  const monthDays = useMemo(
    () => buildMonthDays(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  const availableReferences = useMemo(() => {
    return TEST_BARCODE_REFERENCES.filter((item) => {
      if (startDate && item.createdDate < startDate) return false;
      if (endDate && item.createdDate > endDate) return false;
      return true;
    }).map(({ value, label }) => ({ value, label }));
  }, [startDate, endDate]);

  const handleReferenceChange = (val) => {
    setSelectedReference(val);
    setFeedback("");
  };

  const handlePrintBarcode = () => {
    if (!selectedReference) {
      setFeedback("Please select a Reference before printing the barcode.");
      return;
    }

    setFeedback("");

    // TODO (Backend/API): Connect to ASP.NET Core barcode generator / print endpoint if server-rendered PDF is required
    const printWindow = window.open("", "_blank", "width=480,height=320");
    if (!printWindow) {
      setFeedback("Pop-up blocked. Please allow pop-ups to print the barcode.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Barcode - ${selectedReference}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
            }
            .barcode-box {
              border: 1px solid #212529;
              padding: 18px 28px;
              text-align: center;
            }
            .bars {
              height: 54px;
              width: 240px;
              margin: 0 auto 10px;
              background: repeating-linear-gradient(
                90deg,
                #000 0px,
                #000 2px,
                #fff 2px,
                #fff 4px,
                #000 4px,
                #000 7px,
                #fff 7px,
                #fff 9px
              );
            }
            .ref-code {
              font-size: 15px;
              font-weight: 700;
              letter-spacing: 2px;
              color: #111111;
            }
          </style>
        </head>
        <body>
          <div class="barcode-box">
            <div class="bars"></div>
            <div class="ref-code">${selectedReference}</div>
          </div>
          <script>
            window.onload = function () {
              window.print();
              window.close();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const renderPickerPopup = (which, activeValue) => {
    if (openPicker !== which) return null;

    const headerTitle =
      pickerMode === "decade"
        ? `${decadeStart}-${decadeStart + 9}`
        : pickerMode === "month"
          ? String(viewYear)
          : `${SHORT_MONTHS[viewMonth]} ${viewYear}`;

    return (
      <div className={styles.decadePopup}>
        <div className={styles.popupHeader}>
          <button
            type="button"
            onClick={handleHeaderPrev}
            className={styles.navArrowBtn}
            aria-label="Previous"
          >
            &laquo;
          </button>

          <button
            type="button"
            onClick={() =>
              setPickerMode((prev) =>
                prev === "day"
                  ? "month"
                  : prev === "month"
                    ? "decade"
                    : "decade",
              )
            }
            className={styles.headerTitleBtn}
          >
            {headerTitle}
          </button>

          <button
            type="button"
            onClick={handleHeaderNext}
            className={styles.navArrowBtn}
            aria-label="Next"
          >
            &raquo;
          </button>
        </div>

        {pickerMode === "decade" && (
          <div className={styles.decadeGrid}>
            {decadeYears.map((item) => {
              const isSelected = item.year === viewYear;
              const matchesSearch =
                dateSearchQuery.trim() !== "" &&
                item.label.includes(dateSearchQuery.trim());

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handlePickYear(item.year)}
                  className={`${styles.decadeCell} ${
                    item.muted ? styles.mutedCell : ""
                  } ${isSelected ? styles.selectedCell : ""} ${
                    matchesSearch && !isSelected ? styles.matchedCell : ""
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        {pickerMode === "month" && (
          <div className={styles.monthGrid}>
            {SHORT_MONTHS.map((mName, idx) => {
              const isSelected = idx === viewMonth;
              return (
                <button
                  key={mName}
                  type="button"
                  onClick={() => handlePickMonth(idx)}
                  className={`${styles.monthCell} ${
                    isSelected ? styles.selectedCell : ""
                  }`}
                >
                  {mName}
                </button>
              );
            })}
          </div>
        )}

        {pickerMode === "day" && (
          <>
            <div className={styles.weekRow}>
              {WEEK_DAYS.map((wd) => (
                <span key={wd} className={styles.weekLabel}>
                  {wd}
                </span>
              ))}
            </div>
            <div className={styles.daysGrid}>
              {monthDays.map((cell) => {
                const isSelected = cell.dateStr === activeValue;
                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    onClick={() => handlePickDay(which, cell.dateStr)}
                    className={`${styles.dayCell} ${
                      cell.muted ? styles.mutedCell : ""
                    } ${isSelected ? styles.selectedCell : ""}`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formCard}>
        <PageHeader title="Search Request" />

        <div className={styles.filterRow}>
          {/* Start Date */}
          <div className={styles.fieldGroup} ref={startPickerRef}>
            <label htmlFor="barcodeStartDate" className={styles.label}>
              Start Date
            </label>
            <div className={styles.dateBoxWrap}>
              <input
                id="barcodeStartDate"
                type="text"
                value={startDate}
                onFocus={() => openPickerFor("start")}
                onClick={() => {
                  if (openPicker !== "start") openPickerFor("start");
                }}
                onChange={(e) =>
                  handleManualDateChange("start", e.target.value)
                }
                placeholder="YYYY/MM/DD"
                className={`${styles.input} ${styles.grayInput} ${
                  openPicker === "start" ? styles.activeDateInput : ""
                }`}
              />
              {renderPickerPopup("start", startDate)}
            </div>
          </div>

          {/* End Date */}
          <div className={styles.fieldGroup} ref={endPickerRef}>
            <label htmlFor="barcodeEndDate" className={styles.label}>
              End Date
            </label>
            <div className={styles.dateBoxWrap}>
              <input
                id="barcodeEndDate"
                type="text"
                value={endDate}
                onFocus={() => openPickerFor("end")}
                onClick={() => {
                  if (openPicker !== "end") openPickerFor("end");
                }}
                onChange={(e) => handleManualDateChange("end", e.target.value)}
                placeholder="YYYY/MM/DD"
                className={`${styles.input} ${styles.grayInput} ${
                  openPicker === "end" ? styles.activeDateInput : ""
                }`}
              />
              {renderPickerPopup("end", endDate)}
            </div>
          </div>

          {/* Reference Dropdown */}
          <div className={styles.graySelectWrap}>
            <SearchableSelect
              id="barcodeReference"
              label="Reference"
              options={availableReferences}
              value={selectedReference}
              onChange={handleReferenceChange}
              placeholder="Nothing selected"
            />
          </div>

          {/* Print Barcode Button */}
          <div className={styles.actionCol}>
            <ActionButton
              type="button"
              variant="green"
              fullWidth
              onClick={handlePrintBarcode}
              className={styles.printBtn}
            >
              Print Barcode
            </ActionButton>
          </div>
        </div>

        <div className={styles.bottomDivider} />

        {feedback && <p className={styles.feedbackText}>{feedback}</p>}
      </div>
    </div>
  );
}
