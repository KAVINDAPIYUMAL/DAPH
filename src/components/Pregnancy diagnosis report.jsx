"use client";

import { useEffect, useRef, useState } from "react";
import "./Pregnancy diagnosis report.css";

const USERS = ["MR. SANDUN"];
const LOCATIONS = [
  "Anuradhapura",
  "Nochchiyagama",
  "Thambuttegama",
  "Polonnaruwa",
  "Hingurakgoda",
  "Medirigiriya",
];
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
const TABLE_HEADERS = [
  "No",
  "AI Date",
  "Cow ID",
  "PD Date",
];
const TABLE_TYPE_HEADERS = ["P", "NP"];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export default function PregnancyDiagnosisReport() {
  const [filters, setFilters] = useState({
    user: "",
    location: "",
    year: "",
    month: "December",
  });
  const [visibleFilters, setVisibleFilters] = useState(null);
  const [monthSearchOpen, setMonthSearchOpen] = useState(false);
  const [monthSearch, setMonthSearch] = useState("");
  const [yearPickerOpen, setYearPickerOpen] = useState(false);
  const [yearDecadeStart, setYearDecadeStart] = useState(
    () => Math.floor(new Date().getFullYear() / 10) * 10,
  );
  const monthPickerRef = useRef(null);
  const yearPickerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (monthPickerRef.current && !monthPickerRef.current.contains(event.target)) {
        setMonthSearchOpen(false);
      }
      if (yearPickerRef.current && !yearPickerRef.current.contains(event.target)) {
        setYearPickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const updateFilter = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleView = (event) => {
    event.preventDefault();
    setVisibleFilters({ ...filters });
  };

  const filteredMonths = MONTHS.filter((month) =>
    month.toLowerCase().includes(monthSearch.trim().toLowerCase()),
  );

  const selectMonth = (month) => {
    setFilters((current) => ({ ...current, month }));
    setMonthSearchOpen(false);
    setMonthSearch("");
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from(
    { length: 12 },
    (_, index) => yearDecadeStart + index - 1,
  );

  const openYearPicker = () => {
    const selectedYear = Number(filters.year) || new Date().getFullYear();
    setYearDecadeStart(Math.floor(selectedYear / 10) * 10);
    setYearPickerOpen(true);
  };

  const selectYear = (year) => {
    setFilters((current) => ({ ...current, year: String(year) }));
    setYearPickerOpen(false);
  };

  const exportExcel = () => {
    const reportFields = [
      ["Tech Code", visibleFilters?.user ?? ""],
      ["Year", visibleFilters?.year ?? ""],
      ["Month", visibleFilters?.month ?? ""],
      ["VS Office", visibleFilters?.location ?? ""],
    ];
    const fieldRows = reportFields
      .map(
        ([label, value]) =>
          `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
      )
      .join("");
    const headerCells = TABLE_HEADERS.map(
      (header) => `<th>${escapeHtml(header)}</th>`,
    ).concat([
      '<th colspan="2">Type Of AI</th>',
    ]).join("");
    const subHeaderCells = TABLE_TYPE_HEADERS.map(
      (header) => `<th>${escapeHtml(header)}</th>`,
    ).join("");
    const spreadsheet = [
      "<!doctype html><html><head><meta charset=\"utf-8\"></head><body>",
      "<table>",
      `<tr><th colspan="${TABLE_HEADERS.length + TABLE_TYPE_HEADERS.length}">Pregnancy Diagnosis Report</th></tr>`,
      fieldRows,
      `<tr>${headerCells}</tr>`,
      `<tr><th colspan="${TABLE_HEADERS.length}" style="border:0"></th>${subHeaderCells}</tr>`,
      "</table></body></html>",
    ].join("");
    const blob = new Blob(["\ufeff", spreadsheet], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Pregnancy-Diagnosis-Report.xls";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="aiPerformanceReport">
      <section className="aiReportFilter" aria-labelledby="aiReportTitle">
        <h1 id="aiReportTitle">Pregnancy Diagnosis Report</h1>
        <form onSubmit={handleView}>
          <div className="aiFilterGrid">
            <label className="aiFilterField">
              <span>User</span>
              <select name="user" value={filters.user} onChange={updateFilter}>
                <option value="">choose one of the following</option>
                {USERS.map((user) => (
                  <option key={user} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </label>

            <label className="aiFilterField">
              <span>Location</span>
              <select
                name="location"
                value={filters.location}
                onChange={updateFilter}
              >
                <option value="">choose one of the following</option>
                {LOCATIONS.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </label>

            <div className="aiFilterField">
              <span>Year</span>
              <div className="aiYearPicker" ref={yearPickerRef}>
                <input
                  className="aiYearInput"
                  name="year"
                  type="text"
                  value={filters.year}
                  readOnly
                  placeholder="Year"
                  aria-label="Year"
                  role="combobox"
                  aria-haspopup="listbox"
                  aria-expanded={yearPickerOpen}
                  aria-controls="aiYearOptions"
                  onClick={openYearPicker}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setYearPickerOpen(false);
                    }
                  }}
                />
                {yearPickerOpen && (
                  <div className="aiYearDropdown">
                    <div className="aiYearHeader">
                      <button
                        type="button"
                        aria-label="Previous decade"
                        onClick={() =>
                          setYearDecadeStart((start) => start - 10)
                        }
                      >
                        «
                      </button>
                      <strong>
                        {yearDecadeStart}-{yearDecadeStart + 9}
                      </strong>
                      <button
                        type="button"
                        aria-label="Next decade"
                        onClick={() =>
                          setYearDecadeStart((start) => start + 10)
                        }
                      >
                        »
                      </button>
                    </div>
                    <div
                      className="aiYearGrid"
                      id="aiYearOptions"
                      role="listbox"
                      aria-label="Select year"
                    >
                      {yearOptions.map((year) => (
                        <button
                          key={year}
                          className={[
                            "aiYearOption",
                            year < yearDecadeStart || year > yearDecadeStart + 9
                              ? "aiYearOutside"
                              : "",
                            Number(filters.year) === year ? "aiYearSelected" : "",
                            !filters.year && year === currentYear
                              ? "aiYearCurrent"
                              : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          type="button"
                          role="option"
                          aria-selected={Number(filters.year) === year}
                          onClick={() => selectYear(year)}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="aiFilterField">
              <span>Month</span>
              <div className="aiMonthPicker" ref={monthPickerRef}>
                <button
                  className="aiMonthTrigger"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={monthSearchOpen}
                  aria-controls="aiMonthOptions"
                  onClick={() => {
                    setMonthSearchOpen((open) => !open);
                    setMonthSearch("");
                  }}
                >
                  <span>{filters.month}</span>
                  <span className="aiMonthCaret" aria-hidden="true">
                    ▾
                  </span>
                </button>
                {monthSearchOpen && (
                  <div className="aiMonthDropdown">
                    <input
                      className="aiMonthSearch"
                      type="search"
                      aria-label="Search months"
                      placeholder="Search months..."
                      autoFocus
                      value={monthSearch}
                      onChange={(event) => setMonthSearch(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          setMonthSearchOpen(false);
                        } else if (event.key === "Enter" && filteredMonths[0]) {
                          event.preventDefault();
                          selectMonth(filteredMonths[0]);
                        }
                      }}
                    />
                    <ul
                      className="aiMonthOptions"
                      id="aiMonthOptions"
                      role="listbox"
                      aria-label="Months"
                    >
                      {filteredMonths.length > 0 ? (
                        filteredMonths.map((month) => (
                          <li key={month} role="presentation">
                            <button
                              className="aiMonthOption"
                              type="button"
                              role="option"
                              aria-selected={month === filters.month}
                              onClick={() => selectMonth(month)}
                            >
                              {month}
                            </button>
                          </li>
                        ))
                      ) : (
                        <li className="aiMonthEmpty" role="presentation">
                          No matching months
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
          <button className="aiViewButton" type="submit">
            View
          </button>
        </form>
      </section>

      <section className="aiReportSheet" aria-label="Pregnancy diagnosis report">
        <div className="aiReportActions">
          <button type="button" onClick={exportExcel}>
            Excel
          </button>
          <button type="button" onClick={() => window.print()}>
            <i className="fa-solid fa-print" aria-hidden="true" /> Print
          </button>
        </div>

        <dl className="aiReportDetails">
          <div>
            <dt>Tech Code :</dt>
            <dd>{visibleFilters?.user}</dd>
          </div>
          <div>
            <dt>Year :</dt>
            <dd>{visibleFilters?.year}</dd>
          </div>
          <div>
            <dt>Month :</dt>
            <dd>{visibleFilters?.month}</dd>
          </div>
          <div>
            <dt>VS Office :</dt>
            <dd>{visibleFilters?.location}</dd>
          </div>
        </dl>

        <div className="aiReportTableWrap">
          <table className="aiReportTable">
            <colgroup>
              <col className="aiReportNoColumn" />
              <col className="aiReportDateColumn" />
              <col className="aiReportCowColumn" />
              <col className="aiReportPDDateColumn" />
              <col className="aiReportTypeColumn" />
              <col className="aiReportTypeColumn" />
            </colgroup>
            <thead>
              <tr>
                {TABLE_HEADERS.map((header) => (
                  <th key={header} scope="col" rowSpan="2">
                    {header}
                  </th>
                ))}
                <th scope="colgroup" colSpan="2">
                  Type Of AI
                </th>
              </tr>
              <tr>
                {TABLE_TYPE_HEADERS.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody />
          </table>
        </div>

        <div className="aiReportSignatures">
          <div className="aiSignatureColumn aiCertificationColumn">
            <p>Certified Correct</p>
            <p>Veterinary Surgeon&apos;s Signature</p>
            <p>Date</p>
          </div>
          <div className="aiStampColumn">
            <p>Rubber Stamp</p>
          </div>
        </div>
      </section>
    </div>
  );
}