"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./allocate-broad-activity-vs.module.css";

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

const DISTRICTS = ["Anuradhapura", "Polonnaruwa"];

const VS_OFFICES_BY_DISTRICT = {
  Anuradhapura: [
    { id: "vs-anu-1", name: "VS Office - Anuradhapura", currentAmount: 0 },
    { id: "vs-anu-2", name: "VS Office - Kekirawa", currentAmount: 0 },
    { id: "vs-anu-3", name: "VS Office - Medawachchiya", currentAmount: 0 },
    { id: "vs-anu-4", name: "VS Office - Thalawa", currentAmount: 0 },
  ],
  Polonnaruwa: [
    { id: "vs-pol-1", name: "VS Office - Polonnaruwa", currentAmount: 0 },
    { id: "vs-pol-2", name: "VS Office - Hingurakgoda", currentAmount: 0 },
    { id: "vs-pol-3", name: "VS Office - Medirigiriya", currentAmount: 0 },
  ],
};

function SearchableDropdown({
  value,
  options,
  placeholder = "Nothing Selected",
  onSelect,
  onBeforeOpen,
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
    if (!isOpen && typeof onBeforeOpen === "function") {
      const allowed = onBeforeOpen();
      if (allowed === false) return;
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

export default function AllocateBroadActivityVsPage() {
  const [broadActivity, setBroadActivity] = useState("");
  const [allocatedAmount, setAllocatedAmount] = useState("0");
  const [district, setDistrict] = useState("");
  const [newAmounts, setNewAmounts] = useState({});
  const [remarks, setRemarks] = useState("");
  const [errorModal, setErrorModal] = useState(null);

  const vsRows = useMemo(() => {
    if (!broadActivity || !district) return [];
    return VS_OFFICES_BY_DISTRICT[district] || [];
  }, [broadActivity, district]);

  const approvedTotal = useMemo(() => {
    const parsed = Number(allocatedAmount);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [allocatedAmount]);

  const allocatedTotal = useMemo(() => {
    return vsRows.reduce((sum, row) => {
      const val = Number(newAmounts[row.id] ?? 0);
      return sum + (Number.isFinite(val) && val > 0 ? val : 0);
    }, 0);
  }, [vsRows, newAmounts]);

  const remainingTotal = Math.max(0, approvedTotal - allocatedTotal);

  const formatMoney = (num) => {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleDistrictBeforeOpen = () => {
    if (!broadActivity.trim()) {
      setErrorModal({
        title: "Error",
        message: "Please select a BroadActivity",
      });
      return false;
    }
    return true;
  };

  const handleNewAmountChange = (rowId, val) => {
    setNewAmounts((prev) => ({
      ...prev,
      [rowId]: val,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!broadActivity.trim()) {
      setErrorModal({
        title: "Error",
        message: "Please select a BroadActivity",
      });
      return;
    }

    setErrorModal({
      title: "Error",
      message:
        "Error updating the table UPDATE CAPEX_ALLOCATION_SUB_DATA SET END_DTM=GETDATE(), ENDED_BY='901920664V' WHERE CAPEX_ALLOCATION_INDEX AND LOCATION_ID IN (controller.action) AND END_DTM IS NULL null",
    });
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.card}>
        <h1 className={styles.pageTitle}>
          Allocate BroadAcivity Allocation to VS
        </h1>

        <form onSubmit={handleSubmit}>
          <div className={styles.topFilterRow}>
            <div className={styles.fieldCol}>
              <label className={styles.label}>Broad Activities</label>
              <SearchableDropdown
                value={broadActivity}
                options={BROAD_ACTIVITIES}
                placeholder="Nothing Selected"
                onSelect={(val) => {
                  setBroadActivity(val);
                  setNewAmounts({});
                }}
              />
            </div>

            <div className={styles.fieldCol}>
              <label htmlFor="allocatedAmountInput" className={styles.label}>
                Allocated Amount
              </label>
              <input
                id="allocatedAmountInput"
                type="text"
                className={styles.allocatedAmountInput}
                value={allocatedAmount}
                onChange={(e) => setAllocatedAmount(e.target.value)}
              />
            </div>

            <div className={styles.fieldCol}>
              <label className={styles.label}>District</label>
              <SearchableDropdown
                value={district}
                options={DISTRICTS}
                placeholder="Nothing Selected"
                onBeforeOpen={handleDistrictBeforeOpen}
                onSelect={(val) => {
                  setDistrict(val);
                  setNewAmounts({});
                }}
              />
            </div>
          </div>

          <div className={styles.middleSplitRow}>
            <div className={styles.vsTableBox}>
              <table className={styles.vsTable}>
                <thead>
                  <tr>
                    <th className={styles.thVsName}>VS Office name</th>
                    <th className={styles.thCurrentAmt}>Current Amount</th>
                    <th className={styles.thNewAmt}>New Amount</th>
                    <th className={styles.thBlankCorner} aria-hidden="true">
                      &nbsp;
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vsRows.length === 0 ? (
                    <tr className={styles.emptyBandRow}>
                      <td colSpan={4}>&nbsp;</td>
                    </tr>
                  ) : (
                    vsRows.map((row) => (
                      <tr key={row.id} className={styles.dataRow}>
                        <td>{row.name}</td>
                        <td>{formatMoney(row.currentAmount)}</td>
                        <td>
                          <input
                            type="text"
                            aria-label={`New Amount for ${row.name}`}
                            className={styles.rowAmountInput}
                            value={newAmounts[row.id] ?? ""}
                            onChange={(e) =>
                              handleNewAmountChange(row.id, e.target.value)
                            }
                          />
                        </td>
                        <td className={styles.tdBlankCorner} aria-hidden="true">
                          &nbsp;
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className={styles.summaryBox}>
              <div className={styles.summaryLine}>
                <span className={styles.summaryLabel}>Approved Amount :</span>
                <span className={styles.summaryBlueValue}>
                  {formatMoney(approvedTotal)}
                </span>
              </div>
              <div className={styles.summaryLine}>
                <span className={styles.summaryLabel}>Allocated Amount :</span>
                <span className={styles.summaryRedValue}>
                  {formatMoney(allocatedTotal)}
                </span>
              </div>
              <div className={styles.summaryLine}>
                <span className={styles.summaryLabel}>Remaining Amount :</span>
                <span className={styles.summaryGreenValue}>
                  {formatMoney(remainingTotal)}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.remarksFrameBox}>
            <div className={styles.remarksSection}>
              <label htmlFor="remarksTextarea" className={styles.label}>
                Remarks
              </label>
              <textarea
                id="remarksTextarea"
                className={styles.remarksTextarea}
                placeholder="value"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>

            <div className={styles.submitCol}>
              <button type="submit" className={styles.submitBtn}>
                Submit
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Maroon Error Modal */}
      {errorModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="vsAllocErrorTitle"
        >
          <div className={styles.alertModalBox}>
            <div className={styles.errorIconRing} aria-hidden="true">
              ✕
            </div>
            <h2 id="vsAllocErrorTitle" className={styles.alertTitle}>
              {errorModal.title}
            </h2>
            <p className={styles.alertMessage}>{errorModal.message}</p>
            <button
              type="button"
              className={styles.alertOkBtn}
              onClick={() => setErrorModal(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}