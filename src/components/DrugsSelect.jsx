"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./DrugsSelect.module.css";

export const DRUG_OPTIONS = [
  "Amoxicillin LA 100ml",
  "B 12 Thonophosphan 100ml",
  "Clophenramne maleate 100ml",
  "Dexamethozone 100ml",
  "Disposable Syringe 10cc (100Pack)",
  "Disposable Syringe 20cc (50Pack)",
  "Enrofloxacin 10% LA 100ml",
  "Flunixin 100ml",
  "Flunixin 50ml",
  "Hypodermic Needles 18 G (100Pack)",
  "Hypodermic Needles 21 G (100Packc)",
  "Ivermectin 100ml",
  "Ketoprofen 100ml",
  "Oxitetracycline 5% 100ml",
  "Oxytetracycllin 20 % LA 100ml",
  "Oxytocin 100ml",
  "Oxytocin 50ml",
  "TrimethoprimSulpha 100ml",
  "Vit.AD3E 50ml",
];

export default function DrugsSelect({
  id = "drugs-select",
  label = "Sub Category",
  value = [],
  onChange,
  placeholder = "choose one of the following",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef(null);

  const selectedItems = Array.isArray(value) ? value : [];

  useEffect(() => {
    function handleOutsideClick(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredOptions = DRUG_OPTIONS.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleToggleItem = (item) => {
    if (!onChange) return;
    const updated = selectedItems.includes(item)
      ? selectedItems.filter((val) => val !== item)
      : [...selectedItems, item];
    onChange(updated);
  };

  const handleSelectAll = () => {
    if (!onChange) return;
    onChange([...DRUG_OPTIONS]);
  };

  const handleDeselectAll = () => {
    if (!onChange) return;
    onChange([]);
  };

  const getDisplayText = () => {
    if (selectedItems.length === 0) {
      return placeholder;
    }
    if (selectedItems.length === DRUG_OPTIONS.length) {
      return "All Selected";
    }
    return selectedItems.join(", ");
  };

  return (
    <div className={styles.fieldGroup} ref={containerRef}>
      <label htmlFor={id} className={styles.label}>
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
              strokeWidth="2.5"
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