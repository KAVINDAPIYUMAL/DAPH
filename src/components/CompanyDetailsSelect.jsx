"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./CompanyDetailsSelect.module.css";

export const COMPANY_DETAILS_OPTIONS = [
  "Chello",
  "Cargils",
  "Parakum Co operative society Polonnaruwa",
  "Nestlé Lanka PLC",
  "MILCO Private Limited",
  "Pelwatte Dairy Industries Ltd",
  "CIC",
  "Rich Life",
  "Himali pvt Ltd",
];

export default function CompanyDetailsSelect({
  id = "company-details-select",
  label = "Company Details",
  value = [],
  onChange,
  placeholder = "choose one of the following",
  required = false,
  multiple = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef(null);

  const selectedItems = Array.isArray(value)
    ? value
    : value
    ? [value]
    : [];

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredOptions = COMPANY_DETAILS_OPTIONS.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleToggleItem = (item) => {
    if (!onChange) return;
    if (multiple) {
      const updated = selectedItems.includes(item)
        ? selectedItems.filter((val) => val !== item)
        : [...selectedItems, item];
      onChange(updated);
    } else {
      onChange(item);
      setIsOpen(false);
    }
  };

  const handleSelectAll = () => {
    if (!onChange) return;
    onChange([...COMPANY_DETAILS_OPTIONS]);
  };

  const handleDeselectAll = () => {
    if (!onChange) return;
    onChange([]);
  };

  const getDisplayText = () => {
    if (selectedItems.length === 0) {
      return placeholder;
    }
    if (multiple && selectedItems.length === COMPANY_DETAILS_OPTIONS.length) {
      return "All Selected";
    }
    return selectedItems.join(", ");
  };

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      <label htmlFor={id} className={styles.label}>
        {required && <span className={styles.requiredStar}>*</span>}
        {label}
      </label>

      <div className={styles.dropdownWrapper}>
        <button
          id={id}
          type="button"
          className={`${styles.dropdownTrigger} ${
            isOpen ? styles.dropdownTriggerOpen : ""
          }`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <span
            className={
              selectedItems.length === 0
                ? styles.placeholderText
                : styles.selectedText
            }
          >
            {getDisplayText()}
          </span>
          <span className={styles.chevron} aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div className={styles.dropdownMenu}>
            <input
              type="text"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={`Search ${label}`}
              autoFocus
            />

            {multiple && (
              <div className={styles.bulkActions}>
                <button
                  type="button"
                  className={styles.bulkBtn}
                  onClick={handleSelectAll}
                >
                  Select All
                </button>
                <button
                  type="button"
                  className={styles.bulkBtn}
                  onClick={handleDeselectAll}
                >
                  Deselect All
                </button>
              </div>
            )}

            <div className={styles.optionsList}>
              {filteredOptions.length === 0 ? (
                <div className={styles.noOption}>No options found</div>
              ) : (
                filteredOptions.map((item) => {
                  const isSelected = selectedItems.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`${styles.optionItem} ${
                        isSelected ? styles.optionItemActive : ""
                      }`}
                      onClick={() => handleToggleItem(item)}
                    >
                      {item}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}