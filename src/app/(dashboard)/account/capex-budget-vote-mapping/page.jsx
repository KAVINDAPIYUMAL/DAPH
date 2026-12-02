"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./vote-kbarsmapping-view.module.css";

const ACCOUNT_TYPES = ["Capex Budget"];

const VOTES = [
  "2001-1 VETERINARY OFFICE RENOVATION",
  "2001-2 REPAIR OF OFFICIAL QUARTERS",
  "2001-3 REPAIR OF OFFICIAL QUARTERS",
  "2001-4 RENOVATION OF THE PROVINCIAL DIRECTOR'S OFFICE",
  "2003-1 VEHICLE",
  "2101-1 VEHICLE",
  "2102-1 FURNITURE AND OFFICE EQUIPMENT",
  "2102-2 FURNITURE AND OFFICE EQUIPMENT",
  "2103-1 MACHINERY AND MACHINERY",
  "2104-1 CONSTRUCTION OF VETERINARY OFFICES",
  "2104-2 PROVINCIAL DEVELOPMENT ACTIVITIES",
  "2109-1 INSTALLING A DATA MANAGEMENT SYSTEM",
  "2202-1 DEVELOPMENT OF ANIMAL PRODUCTION",
  "2202-2 PROJECT TO ADAPT THE AGRICULTURAL COMMUNITY TO THE ADVERSE EFFECTS OF CLIMATE CHANGE",
  "2202-3 ANIMAL DEVELOPMENT",
  "2202-4 PUBLIC HEALTH VETERINARY SERVICES",
  "2202-5 SMALL AND MEDIUM SCALE FARM PROMOTION",
  "2401-1 KNOWLEDGE AND ORGANIZATIONAL DEVELOPMENT",
  "2502-1 ANIMAL DEVELOPMENT",
  "2502-2 PUBLIC HEALTH VETERINARY SERVICES",
  "2502-3 SMALL AND MEDIUM SCALE FARM PROMOTION",
  "2502-4 PROJECT TO ADAPT THE AGRICULTURAL COMMUNITY TO THE ADVERSE EFFECTS OF CLIMATE CHANGE",
  "2601-1 FARM INFRASTRUCTURE DEVELOPMENT",
  "2701-1 LABORATORY EQUIPMENT",
];

const BROAD_ACTIVITIES = [
  "Dairy Farm Development up to commercial Level",
  "Provide farm-gate technical service",
  "Expand AI service",
  "Natural Breeding promotion in selected herds",
  "Animal Feed resource development",
  "Provide technical support to control mastitis",
  "Improve Health staus in cattle and buffaloes",
  "Commercial goat and sheep farming promotion",
  "Poultry meat production improvement",
  "Layer farm productivity improvement",
  "Quality chick supply promotion",
  "Dairy & meat product quality assurance",
  "Establishment of sales outlets",
  "Enhance immunity against rabies among dog population",
  "Dog population control",
  "Farmer society strengthening",
  "Create pleasant working environment",
  "All essential data are recorded and analyzed",
  "Infrastructure development in the Thirappane farm",
  "Establish demonstration unit at Thirappane farm",
  "Livestock Promotion",
  "Enhance competency in officers",
];

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "broadActivity", label: "Broad Activity" },
  { key: "startDate", label: "Start Date" },
  { key: "endDate", label: "End Date" },
];

function SortTriangles({ direction, isActive }) {
  return (
    <span className={styles.sortArrowsStack} aria-hidden="true">
      <span
        className={`${styles.triUp} ${
          isActive && direction === "asc" ? styles.triActive : styles.triMuted
        }`}
      >
        ▲
      </span>
      <span
        className={`${styles.triDown} ${
          isActive && direction === "desc" ? styles.triActive : styles.triMuted
        }`}
      >
        ▼
      </span>
    </span>
  );
}

function SearchableDropdown({
  value,
  options,
  placeholder = "Nothing Selected",
  onSelect,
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

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setQuery("");
      return next;
    });
  };

  return (
    <div className={styles.pickerBox} ref={wrapRef}>
      <button
        type="button"
        className={`${styles.selectBtn} ${isOpen ? styles.selectBtnOpen : ""}`}
        onClick={handleToggle}
        title={value || placeholder}
      >
        <span className={value ? styles.valueText : styles.placeholderText}>
          {value || placeholder}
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
              className={styles.dropdownSearchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              aria-label="Search options"
            />
          </div>

          <ul className={styles.optionsList} role="listbox">
            {filtered.length === 0 ? (
              <li className={styles.emptyOption}>No matches found</li>
            ) : (
              filtered.map((opt) => {
                const isSelected = value === opt;
                return (
                  <li
                    key={opt}
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.optionItem} ${
                      isSelected ? styles.optionSelected : ""
                    }`}
                    onClick={() => {
                      onSelect(opt);
                      setIsOpen(false);
                    }}
                  >
                    {opt}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function pad2(num) {
  return String(num).padStart(2, "0");
}

function parseSlashDate(str) {
  const match = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec((str || "").trim());
  if (!match) return new Date(2026, 0, 1);
  const y = Number(match[1]);
  const m = Number(match[2]) - 1;
  const d = Number(match[3]);
  const dt = new Date(y, m, d);
  return Number.isNaN(dt.getTime()) ? new Date(2026, 0, 1) : dt;
}

function formatSlashDate(dateObj) {
  return `${dateObj.getFullYear()}/${pad2(dateObj.getMonth() + 1)}/${pad2(
    dateObj.getDate()
  )}`;
}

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

function SlashDateInput({ id, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const initialDate = useMemo(() => parseSlashDate(value), [value]);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const wrapRef = useRef(null);

  useEffect(() => {
    const dt = parseSlashDate(value);
    setViewYear(dt.getFullYear());
    setViewMonth(dt.getMonth());
  }, [value]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrev = new Date(viewYear, viewMonth, 0).getDate();

    const cells = [];
    for (let i = firstDay - 1; i >= 0; i -= 1) {
      cells.push({
        day: daysInPrev - i,
        monthOffset: -1,
        date: new Date(viewYear, viewMonth - 1, daysInPrev - i),
      });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({
        day: d,
        monthOffset: 0,
        date: new Date(viewYear, viewMonth, d),
      });
    }
    let nextDay = 1;
    while (cells.length < 42) {
      cells.push({
        day: nextDay,
        monthOffset: 1,
        date: new Date(viewYear, viewMonth + 1, nextDay),
      });
      nextDay += 1;
    }
    return cells;
  }, [viewYear, viewMonth]);

  const selectedFormatted = formatSlashDate(parseSlashDate(value));

  return (
    <div className={styles.datePickerWrap} ref={wrapRef}>
      <input
        id={id}
        type="text"
        className={styles.modalInput}
        value={value}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => onChange(e.target.value)}
        placeholder="YYYY/MM/DD"
      />

      {isOpen && (
        <div className={styles.calendarPopup}>
          <div className={styles.calendarTopBar}>
            <button
              type="button"
              className={styles.calNavBtn}
              aria-label="Previous month"
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear((y) => y - 1);
                } else {
                  setViewMonth((m) => m - 1);
                }
              }}
            >
              ‹
            </button>
            <span className={styles.calMonthLabel}>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              className={styles.calNavBtn}
              aria-label="Next month"
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear((y) => y + 1);
                } else {
                  setViewMonth((m) => m + 1);
                }
              }}
            >
              ›
            </button>
          </div>

          <div className={styles.calWeekdays}>
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((wd) => (
              <span key={wd} className={styles.calWeekdayCell}>
                {wd}
              </span>
            ))}
          </div>

          <div className={styles.calDaysGrid}>
            {calendarCells.map((cell, idx) => {
              const cellStr = formatSlashDate(cell.date);
              const isSelected = cellStr === selectedFormatted;
              const isMuted = cell.monthOffset !== 0;

              return (
                <button
                  key={`${cellStr}-${idx}`}
                  type="button"
                  className={`${styles.calDayBtn} ${
                    isMuted ? styles.calDayMuted : ""
                  } ${isSelected ? styles.calDaySelected : ""}`}
                  onClick={() => {
                    onChange(cellStr);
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
  );
}

export default function CapexBudgetVoteMappingPage() {
  const [mappings, setMappings] = useState([]);
  const [accountType, setAccountType] = useState("Capex Budget");
  const [vote, setVote] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [broadActivity, setBroadActivity] = useState("");
  const [mainComponent, setMainComponent] = useState("");
  const [subComponent, setSubComponent] = useState("");
  const [startDate, setStartDate] = useState("2026/01/01");
  const [endDate, setEndDate] = useState("2026/12/31");

  const [errorModalMessage, setErrorModalMessage] = useState(null);

  const handleSubmitFilter = () => {
    setHasSearched(true);
    setCurrentPage(1);
  };

  const handleOpenAddModal = () => {
    setBroadActivity("");
    setMainComponent("");
    setSubComponent("");
    setStartDate("2026/01/01");
    setEndDate("2026/12/31");
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddMappingSubmit = (e) => {
    e.preventDefault();

    const activeVoteLabel = vote || "2001-1 VETERINARY OFFICE RENOVATION";
    const activeBroadLabel =
      broadActivity || "Dairy Farm Development up to commercial Level";

    setErrorModalMessage(
      `null . Error updating the table UPDATE CAPEX_BUDGET_REQUEST_MAIN_DATA SET VOTE_ID=${JSON.stringify(
        activeVoteLabel
      )}, UPDATED_BY='901920664V', UPDATED_DATE='2026/12/02', START_DTM=${JSON.stringify(
        startDate
      )}, END_DTM=${JSON.stringify(
        endDate
      )} WHERE REQUEST_ID = AND END_DTM IS NULL`
    );
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredMappings = useMemo(() => {
    const byVote =
      !hasSearched || !vote
        ? []
        : mappings.filter(
            (m) => m.accountType === accountType && m.vote === vote
          );

    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? byVote
      : byVote.filter(
          (m) =>
            String(m.id).toLowerCase().includes(q) ||
            String(m.broadActivity).toLowerCase().includes(q) ||
            String(m.startDate).toLowerCase().includes(q) ||
            String(m.endDate).toLowerCase().includes(q)
        );

    if (!sortConfig.key) return searched;

    return [...searched].sort((a, b) => {
      if (sortConfig.key === "id") {
        return sortConfig.direction === "asc" ? a.id - b.id : b.id - a.id;
      }
      const aVal = String(a[sortConfig.key] ?? "");
      const bVal = String(b[sortConfig.key] ?? "");
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [mappings, hasSearched, accountType, vote, searchQuery, sortConfig]);

  const totalEntries = filteredMappings.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredMappings.slice(startIdx, startIdx + pageSize);

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>Capex Budget Vote Mapping</h1>

        <div className={styles.filterRow}>
          <div className={styles.fieldCol}>
            <label className={styles.label}>Account Type</label>
            <SearchableDropdown
              value={accountType}
              options={ACCOUNT_TYPES}
              placeholder="Nothing Selected"
              onSelect={(val) => {
                setAccountType(val);
                setHasSearched(false);
              }}
            />
          </div>

          <div className={styles.fieldCol}>
            <label className={styles.label}>Vote</label>
            <SearchableDropdown
              value={vote}
              options={VOTES}
              placeholder="Nothing Selected"
              onSelect={(val) => {
                setVote(val);
                setHasSearched(false);
              }}
            />
          </div>

          <div className={styles.actionCol}>
            <span className={styles.labelSpacer} aria-hidden="true">
              Submit
            </span>
            <button
              type="button"
              className={styles.topSubmitBtn}
              onClick={handleSubmitFilter}
            >
              Submit
            </button>
          </div>
        </div>

        <div className={styles.topDividerLine} />

        <div className={styles.addBtnRow}>
          <button
            type="button"
            className={styles.addBroadBtn}
            onClick={handleOpenAddModal}
          >
            + Add New Broad Activity
          </button>
        </div>

        <div className={styles.toolbarRow}>
          <div className={styles.lengthGroup}>
            <span className={styles.lengthText}>Show</span>
            <select
              aria-label="Show entries"
              className={styles.lengthSelect}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span className={styles.lengthText}>entries</span>
          </div>

          <div className={styles.searchGroup}>
            <label htmlFor="voteMappingSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="voteMappingSearch"
              type="text"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                {COLUMNS.map((col) => {
                  const isSorted = sortConfig.key === col.key;
                  return (
                    <th key={col.key} className={styles.th}>
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => handleSort(col.key)}
                      >
                        <span>{col.label}</span>
                        <SortTriangles
                          direction={sortConfig.direction}
                          isActive={isSorted}
                        />
                      </button>
                    </th>
                  );
                })}
                <th className={styles.thActionHeader}>
                  <div className={styles.thActionTitle}>Actions</div>
                  <div className={styles.thActionArrows}>
                    <SortTriangles direction="asc" isActive={false} />
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length + 1} className={styles.emptyTd}>
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.id} className={styles.dataTr}>
                    <td className={styles.td}>{row.id}</td>
                    <td className={styles.td}>{row.broadActivity}</td>
                    <td className={styles.td}>{row.startDate}</td>
                    <td className={styles.td}>{row.endDate}</td>
                    <td className={styles.tdActions}>
                      <button
                        type="button"
                        className={styles.deleteIconBtn}
                        aria-label={`Delete ${row.broadActivity}`}
                        title="Delete"
                        onClick={() =>
                          setMappings((prev) =>
                            prev.filter((item) => item.id !== row.id)
                          )
                        }
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.paginationBar}>
          <p className={styles.infoText}>
            {totalEntries === 0
              ? "Showing 0 to 0 of 0 entries"
              : `Showing ${startIdx + 1} to ${Math.min(
                  startIdx + pageSize,
                  totalEntries
                )} of ${totalEntries} entries`}
          </p>

          <div className={styles.paginationControls}>
            <button
              type="button"
              className={styles.navTextBtn}
              disabled={totalEntries === 0 || safePage <= 1}
              onClick={() => setCurrentPage((p) => (p > 1 ? p - 1 : 1))}
            >
              Previous
            </button>

            {totalEntries > 0 && (
              <button
                type="button"
                className={styles.activePageBtn}
                onClick={() => setCurrentPage(safePage)}
              >
                {safePage}
              </button>
            )}

            <button
              type="button"
              className={styles.navTextBtn}
              disabled={totalEntries === 0 || safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => (p < totalPages ? p + 1 : totalPages))
              }
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Add New Broad Activity Modal */}
      {isAddModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addBroadActivityTitle"
        >
          <div className={styles.formModalCard}>
            <div className={styles.formModalHeader}>
              <h2
                id="addBroadActivityTitle"
                className={styles.formModalTitle}
              >
                Add New Broad Activity
              </h2>
              <button
                type="button"
                className={styles.modalCloseX}
                aria-label="Close modal"
                onClick={handleCloseAddModal}
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleAddMappingSubmit}
              className={styles.formModalBody}
            >
              <div className={styles.modalField}>
                <label htmlFor="subVoteReadonlyInput" className={styles.modalLabel}>
                  Sub Vote
                </label>
                <input
                  id="subVoteReadonlyInput"
                  type="text"
                  className={styles.modalInput}
                  value={vote}
                  readOnly
                />
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Broad Activity</label>
                <SearchableDropdown
                  value={broadActivity}
                  options={BROAD_ACTIVITIES}
                  placeholder="Nothing Selected"
                  onSelect={setBroadActivity}
                />
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="broadMainComponentInput"
                    className={styles.modalLabel}
                  >
                    Main Component
                  </label>
                  <input
                    id="broadMainComponentInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Main Component"
                    value={mainComponent}
                    onChange={(e) => setMainComponent(e.target.value)}
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="broadSubComponentInput"
                    className={styles.modalLabel}
                  >
                    Sub Component
                  </label>
                  <input
                    id="broadSubComponentInput"
                    type="text"
                    className={styles.modalInput}
                    placeholder="Sub Component"
                    value={subComponent}
                    onChange={(e) => setSubComponent(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label htmlFor="broadStartDateInput" className={styles.modalLabel}>
                    Start Date
                  </label>
                  <SlashDateInput
                    id="broadStartDateInput"
                    value={startDate}
                    onChange={setStartDate}
                  />
                </div>

                <div className={styles.modalField}>
                  <label htmlFor="broadEndDateInput" className={styles.modalLabel}>
                    End Date
                  </label>
                  <SlashDateInput
                    id="broadEndDateInput"
                    value={endDate}
                    onChange={setEndDate}
                  />
                </div>
              </div>

              <div className={styles.formModalFooterRight}>
                <button type="submit" className={styles.submitRedBtn}>
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Maroon Error Occurred Modal */}
      {errorModalMessage && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sorryErrorTitle"
        >
          <div className={styles.alertModalBox}>
            <div className={styles.errorIconRing} aria-hidden="true">
              ✕
            </div>
            <h2 id="sorryErrorTitle" className={styles.alertTitle}>
              Sorry,Error Occurred.
            </h2>
            <p className={styles.alertMessage}>{errorModalMessage}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
              onClick={() => setErrorModalMessage(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}