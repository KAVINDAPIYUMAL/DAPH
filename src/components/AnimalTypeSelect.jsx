"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./AnimalTypeSelect.module.css";

export const ANIMAL_TYPE_OPTIONS = [
  "CATTLE",
  "BUFFALO",
  "GOAT",
  "SHEEP",
  "PIGS",
  "LAYER-CHICKEN",
  "BROILER-CHICKEN",
];

export default function AnimalTypeSelect({
  id = "animal-type-select",
  label = "Animal Type",
  value = [],
  onChange,
  placeholder = "choose one of the following",
}) {
  const [isOpen, setIsOpen] = useState(false);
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

  const handleToggleItem = (item) => {
    if (!onChange) return;
    const updated = selectedItems.includes(item)
      ? selectedItems.filter((val) => val !== item)
      : [...selectedItems, item];
    onChange(updated);
  };

  const handleSelectAll = () => {
    if (!onChange) return;
    onChange([...ANIMAL_TYPE_OPTIONS]);
  };

  const handleDeselectAll = () => {
    if (!onChange) return;
    onChange([]);
  };

  const getDisplayText = () => {
    if (selectedItems.length === 0) {
      return placeholder;
    }
    if (selectedItems.length === ANIMAL_TYPE_OPTIONS.length) {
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
              {ANIMAL_TYPE_OPTIONS.map((item) => {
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
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}