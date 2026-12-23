"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./DisasterSelect.module.css";

const DEFAULT_DISASTER_OPTIONS = [
  "Earthquakes",
  "Landslides",
  "Tsunamis",
  "Volcanic Activity",
  "Avalanches",
  "Floods",
  "Extreme Temperatures",
  "Drought",
  "Wildfires",
  "Cyclones",
  "Storms/Wave Surges",
  "Disease Epidemics",
  "Insect/Animal Plagues",
  "Fengal",
];

export default function DisasterSelect({
  id = "disasterSelectTrigger",
  label = "Disaster",
  value = [],
  onChange,
  options = DEFAULT_DISASTER_OPTIONS,
  placeholder = "choose one of the following",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef(null);

  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  useEffect(() => {
    function handleOutsideClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredOptions = options.filter((item) =>
    item.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const emitChange = (nextSelected) => {
    if (typeof onChange === "function") {
      onChange(nextSelected);
    }
  };

  const toggleItem = (item) => {
    if (selectedValues.includes(item)) {
      emitChange(selectedValues.filter((d) => d !== item));
    } else {
      emitChange([...selectedValues, item]);
    }
  };

  const handleSelectAll = () => {
    const merged = Array.from(new Set([...selectedValues, ...filteredOptions]));
    emitChange(merged);
  };

  const handleDeselectAll = () => {
    if (!searchTerm.trim()) {
      emitChange([]);
      return;
    }
    emitChange(selectedValues.filter((d) => !filteredOptions.includes(d)));
  };

  const displayLabel =
    selectedValues.length === 0
      ? placeholder
      : selectedValues.length === 1
      ? selectedValues[0]
      : `${selectedValues.length} selected`;

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}

      <div className={styles.dropdownWrapper}>
        <button
          id={id}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`${styles.trigger} ${
            selectedValues.length > 0 ? styles.triggerSelected : ""
          }`}
          aria-expanded={isOpen}
        >
          <span className={styles.triggerText}>{displayLabel}</span>
          <svg
            className={styles.arrow}
            viewBox="0 0 12 8"
            width="12"
            height="8"
            aria-hidden="true"
          >
            <polyline
              points="1.5,1.5 6,6.2 10.5,1.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {isOpen && (
          <div className={styles.menu}>
            <div className={styles.searchBox}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
                aria-label="Search disaster"
                autoFocus
              />
            </div>

            <div className={styles.actionsRow}>
              <button
                type="button"
                onClick={handleSelectAll}
                className={styles.actionBtn}
              >
                Select All
              </button>
              <button
                type="button"
                onClick={handleDeselectAll}
                className={styles.actionBtn}
              >
                Deselect All
              </button>
            </div>

            <div className={styles.optionsList} role="listbox">
              {filteredOptions.map((option) => {
                const isSelected = selectedValues.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => toggleItem(option)}
                    className={`${styles.optionItem} ${
                      isSelected ? styles.optionSelected : ""
                    }`}
                  >
                    {option}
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