"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./capex-sub-allocation.module.css";

const SUB_VOTES = [
  "2001-1 VETERINARY OFFICE RENOVATION",
  "2001-2 REPAIR OF OFFICIAL QUARTERS",
  "2001-3 REPAIR OF OFFICIAL QUARTERS",
  "2001-4 RENOVATION OF THE PROVINCIAL DIRECTOR'S OFFICE",
  "2003-1 VEHICLE",
  "2101-1 VEHICLE",
  "2102-1 FURNITURE AND OFFICE EQUIPMENT",
  "2104-1 CONSTRUCTION OF VETERINARY OFFICES",
  "2202-1 DEVELOPMENT OF ANIMAL PRODUCTION",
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

const MAIN_COLUMNS = [
  { key: "id", label: "ID" },
  {
    key: "broadActivityAllocationAmount",
    label: "Broad Activity Allocation Amount",
  },
  { key: "district", label: "District" },
  { key: "allocationAmount", label: "Allocation Amount" },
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
  onOpenError,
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
    if (!isOpen && typeof onOpenError === "function") {
      onOpenError();
      return;
    }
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
                    <span>{opt}</span>
                    {isSelected && (
                      <span className={styles.checkMark} aria-hidden="true">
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
  );
}

export default function CapexSubAllocationPage() {
  const [allocations, setAllocations] = useState([]);
  const [subVote, setSubVote] = useState("");
  const [remainingVoteAllocation, setRemainingVoteAllocation] = useState("0");
  const [broadActivityFilter, setBroadActivityFilter] = useState("");

  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [voteAllocation, setVoteAllocation] = useState("0");
  const [modalBroadActivity, setModalBroadActivity] = useState("");
  const [currentBroadAmount, setCurrentBroadAmount] = useState("0");
  const [newBroadAmount, setNewBroadAmount] = useState("0");
  const [currentAnuradhapura, setCurrentAnuradhapura] = useState("0");
  const [newAnuradhapura, setNewAnuradhapura] = useState("0");
  const [currentPolonnaruwa, setCurrentPolonnaruwa] = useState("0");
  const [newPolonnaruwa, setNewPolonnaruwa] = useState("0");
  const [stagedItems, setStagedItems] = useState([]);

  const [errorModalMessage, setErrorModalMessage] = useState(null);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredAllocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const searched = !q
      ? allocations
      : allocations.filter(
          (item) =>
            String(item.id).toLowerCase().includes(q) ||
            String(item.broadActivityAllocationAmount)
              .toLowerCase()
              .includes(q) ||
            String(item.district).toLowerCase().includes(q) ||
            String(item.allocationAmount).toLowerCase().includes(q)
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
  }, [allocations, searchQuery, sortConfig]);

  const totalEntries = filteredAllocations.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredAllocations.slice(startIdx, startIdx + pageSize);

  const handleOpenAddModal = () => {
    setVoteAllocation("0");
    setModalBroadActivity("");
    setCurrentBroadAmount("0");
    setNewBroadAmount("0");
    setCurrentAnuradhapura("0");
    setNewAnuradhapura("0");
    setCurrentPolonnaruwa("0");
    setNewPolonnaruwa("0");
    setStagedItems([]);
    setIsModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsModalOpen(false);
  };

  const handleStageAdd = () => {
    if (!modalBroadActivity.trim()) {
      setErrorModalMessage("Please Select a Broad Activity");
      return;
    }

    const amountVal =
      String(newBroadAmount || "").trim() ||
      String(newAnuradhapura || "").trim() ||
      String(newPolonnaruwa || "").trim() ||
      "0";

    const nextReqId = stagedItems.length + 1;
    setStagedItems((prev) => [
      ...prev,
      {
        requestId: nextReqId,
        broadActivity: modalBroadActivity.trim(),
        allocation: amountVal,
      },
    ]);
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    setErrorModalMessage(
      "Issue detected on updating details.Oops.Something went wrong. Please contact system administrator. Thank you"
    );
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>
          Capex Sub Allocation To BroadActivities
        </h1>

        <div className={styles.filterRow}>
          <div className={styles.fieldCol}>
            <label className={styles.label}>Sub Vote</label>
            <SearchableDropdown
              value={subVote}
              options={SUB_VOTES}
              placeholder="Nothing Selected"
              onSelect={(val) => {
                setSubVote(val);
                setRemainingVoteAllocation("0");
              }}
            />
          </div>

          <div className={styles.fieldCol}>
            <label htmlFor="remainingVoteAllocInput" className={styles.label}>
              Remaining Vote Allocation
            </label>
            <input
              id="remainingVoteAllocInput"
              type="text"
              className={styles.readonlyInput}
              value={remainingVoteAllocation}
              readOnly
            />
          </div>

          <div className={styles.fieldCol}>
            <label className={styles.label}>Broad Activities</label>
            <SearchableDropdown
              value={broadActivityFilter}
              options={BROAD_ACTIVITIES}
              placeholder="Nothing Selected"
              onSelect={setBroadActivityFilter}
            />
          </div>

          <div className={styles.actionCol}>
            <button
              type="button"
              className={styles.addBroadAllocBtn}
              onClick={handleOpenAddModal}
            >
              + Add New BroadActivity Allocation
            </button>
          </div>
        </div>

        <div className={styles.topDividerLine} />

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
            <label htmlFor="capexSubAllocSearch" className={styles.searchLabel}>
              Search:
            </label>
            <input
              id="capexSubAllocSearch"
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
                {MAIN_COLUMNS.map((col) => {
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
                  <td
                    colSpan={MAIN_COLUMNS.length + 1}
                    className={styles.emptyTd}
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.id} className={styles.dataTr}>
                    <td className={styles.td}>{row.id}</td>
                    <td className={styles.td}>
                      {row.broadActivityAllocationAmount}
                    </td>
                    <td className={styles.td}>{row.district}</td>
                    <td className={styles.td}>{row.allocationAmount}</td>
                    <td className={styles.tdActions}>
                      <button
                        type="button"
                        className={styles.deleteIconBtn}
                        aria-label={`Delete allocation ${row.id}`}
                        onClick={() =>
                          setAllocations((prev) =>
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

      {/* Add Capex Allocation Modal */}
      {isModalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="addCapexAllocTitle"
        >
          <div className={styles.formModalCard}>
            <div className={styles.formModalHeader}>
              <h2 id="addCapexAllocTitle" className={styles.formModalTitle}>
                Add Capex Allocation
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
              onSubmit={handleModalSubmit}
              className={styles.formModalBody}
            >
              <div className={styles.modalField}>
                <label
                  htmlFor="modalVoteAllocation"
                  className={styles.modalLabel}
                >
                  Vote Allocation
                </label>
                <input
                  id="modalVoteAllocation"
                  type="text"
                  className={styles.modalReadonlyInput}
                  value={voteAllocation}
                  readOnly
                />
              </div>

              <div className={styles.modalField}>
                <label className={styles.modalLabel}>Broad Activities</label>
                <SearchableDropdown
                  value={modalBroadActivity}
                  options={BROAD_ACTIVITIES}
                  placeholder="Nothing Selected"
                  onSelect={setModalBroadActivity}
                />
              </div>

              <div className={styles.modalField}>
                <label
                  htmlFor="currentBroadAllocAmt"
                  className={styles.modalLabel}
                >
                  Current BroadActivity Allocation Amount
                </label>
                <input
                  id="currentBroadAllocAmt"
                  type="text"
                  className={styles.modalReadonlyInput}
                  value={currentBroadAmount}
                  readOnly
                />
              </div>

              <div className={styles.modalField}>
                <label htmlFor="newBroadAllocAmt" className={styles.modalLabel}>
                  New BroadActivity Allocation Amount
                </label>
                <input
                  id="newBroadAllocAmt"
                  type="text"
                  className={styles.modalInput}
                  value={newBroadAmount}
                  onChange={(e) => setNewBroadAmount(e.target.value)}
                />
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="currAllocAnuradhapura"
                    className={styles.modalLabel}
                  >
                    Current Allocation Anuradhapura
                  </label>
                  <input
                    id="currAllocAnuradhapura"
                    type="text"
                    className={styles.modalReadonlyInput}
                    value={currentAnuradhapura}
                    readOnly
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="newAllocAnuradhapura"
                    className={styles.modalLabel}
                  >
                    New Allocation Anuradhapura
                  </label>
                  <input
                    id="newAllocAnuradhapura"
                    type="text"
                    className={styles.modalInput}
                    value={newAnuradhapura}
                    onChange={(e) => setNewAnuradhapura(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.twoColGrid}>
                <div className={styles.modalField}>
                  <label
                    htmlFor="currAllocPolonnaruwa"
                    className={styles.modalLabel}
                  >
                    Current Allocation Polonnaruwa
                  </label>
                  <input
                    id="currAllocPolonnaruwa"
                    type="text"
                    className={styles.modalReadonlyInput}
                    value={currentPolonnaruwa}
                    readOnly
                  />
                </div>

                <div className={styles.modalField}>
                  <label
                    htmlFor="newAllocPolonnaruwa"
                    className={styles.modalLabel}
                  >
                    New Allocation Polonnaruwa
                  </label>
                  <input
                    id="newAllocPolonnaruwa"
                    type="text"
                    className={styles.modalInput}
                    value={newPolonnaruwa}
                    onChange={(e) => setNewPolonnaruwa(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.stageBtnRow}>
                <button
                  type="button"
                  className={styles.addStageBtn}
                  onClick={handleStageAdd}
                >
                  ADD
                </button>
              </div>

              <div className={styles.previewTableWrap}>
                <table className={styles.previewTable}>
                  <thead>
                    <tr>
                      <th>Request ID</th>
                      <th>Broad Activity</th>
                      <th>Allocation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stagedItems.length === 0 ? (
                      <tr>
                        <td colSpan={3} className={styles.previewEmptyRow}>
                          &nbsp;
                        </td>
                      </tr>
                    ) : (
                      stagedItems.map((item) => (
                        <tr key={item.requestId}>
                          <td>{item.requestId}</td>
                          <td>{item.broadActivity}</td>
                          <td>{item.allocation}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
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

      {/* Maroon Error Modal */}
      {errorModalMessage && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="capexErrorTitle"
        >
          <div className={styles.alertModalBox}>
            <div className={styles.errorIconRing} aria-hidden="true">
              ✕
            </div>
            <h2 id="capexErrorTitle" className={styles.alertTitle}>
              Error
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