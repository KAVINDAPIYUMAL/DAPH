"use client";

import React, { useEffect, useRef, useState } from "react";
import VsOfficeSelect from "@/components/VsOfficeSelect";
import styles from "./PostMortemProcess.module.css";

const FARM_DETAILS_OPTIONS = [];
const ANIMAL_DETAILS_OPTIONS = [];

export default function PostMortemProcessPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedFarmDetail, setSelectedFarmDetail] = useState("");
  const [isFarmOpen, setIsFarmOpen] = useState(false);
  const [farmSearch, setFarmSearch] = useState("");
  const [selectedAnimalDetail, setSelectedAnimalDetail] = useState("");
  const [isAnimalOpen, setIsAnimalOpen] = useState(false);
  const [animalSearch, setAnimalSearch] = useState("");
  const farmDropdownRef = useRef(null);
  const animalDropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        farmDropdownRef.current &&
        !farmDropdownRef.current.contains(event.target)
      ) {
        setIsFarmOpen(false);
      }
      if (
        animalDropdownRef.current &&
        !animalDropdownRef.current.contains(event.target)
      ) {
        setIsAnimalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const filteredFarms = FARM_DETAILS_OPTIONS.filter((item) =>
    item.toLowerCase().includes(farmSearch.toLowerCase().trim())
  );

  const filteredAnimals = ANIMAL_DETAILS_OPTIONS.filter((item) =>
    item.toLowerCase().includes(animalSearch.toLowerCase().trim())
  );

  const handleViewData = () => {
    // UI interface only — no data displayed
  };

  const handleAddPostMortem = () => {
    // UI interface only
  };

  return (
    <div className={styles.pageWrapper}>
      <section
        className={styles.card}
        aria-labelledby="post-mortem-process-title"
      >
        <h1 id="post-mortem-process-title" className={styles.heading}>
          Post Mortem Process
        </h1>

        <div className={styles.filtersRow}>
          <div className={styles.fieldGroup}>
            <label htmlFor="vs-office-select" className={styles.label}>
              VS Office
            </label>
            <VsOfficeSelect
              id="vs-office-select"
              value={selectedVsOffice}
              onChange={setSelectedVsOffice}
            />
          </div>

          <div className={styles.fieldGroup} ref={farmDropdownRef}>
            <label htmlFor="farm-details-trigger" className={styles.label}>
              Farm Details
            </label>

            <div className={styles.dropdownWrapper}>
              <button
                id="farm-details-trigger"
                type="button"
                className={`${styles.dropdownTrigger} ${
                  isFarmOpen ? styles.dropdownTriggerOpen : ""
                }`}
                onClick={() => setIsFarmOpen((prev) => !prev)}
                aria-expanded={isFarmOpen}
              >
                <span
                  className={
                    selectedFarmDetail
                      ? styles.selectedText
                      : styles.placeholderText
                  }
                >
                  {selectedFarmDetail || "choose one of the following"}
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

              {isFarmOpen && (
                <div className={styles.dropdownMenu}>
                  <input
                    type="text"
                    className={styles.searchInput}
                    value={farmSearch}
                    onChange={(e) => setFarmSearch(e.target.value)}
                    aria-label="Search farm details"
                    autoFocus
                  />

                  <div className={styles.optionsList}>
                    {filteredFarms.length === 0 ? (
                      <div className={styles.noOption}>No options found</div>
                    ) : (
                      filteredFarms.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`${styles.optionItem} ${
                            selectedFarmDetail === item
                              ? styles.optionItemActive
                              : ""
                          }`}
                          onClick={() => {
                            setSelectedFarmDetail(item);
                            setIsFarmOpen(false);
                          }}
                        >
                          {item}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup} ref={animalDropdownRef}>
            <label htmlFor="animal-details-trigger" className={styles.label}>
              Animal Details
            </label>

            <div className={styles.dropdownWrapper}>
              <button
                id="animal-details-trigger"
                type="button"
                className={`${styles.dropdownTrigger} ${
                  isAnimalOpen ? styles.dropdownTriggerOpen : ""
                }`}
                onClick={() => setIsAnimalOpen((prev) => !prev)}
                aria-expanded={isAnimalOpen}
              >
                <span
                  className={
                    selectedAnimalDetail
                      ? styles.selectedText
                      : styles.placeholderText
                  }
                >
                  {selectedAnimalDetail || "choose one of the following"}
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

              {isAnimalOpen && (
                <div className={styles.dropdownMenu}>
                  <input
                    type="text"
                    className={styles.searchInput}
                    value={animalSearch}
                    onChange={(e) => setAnimalSearch(e.target.value)}
                    aria-label="Search animal details"
                    autoFocus
                  />

                  <div className={styles.optionsList}>
                    {filteredAnimals.length === 0 ? (
                      <div className={styles.noOption}>No options found</div>
                    ) : (
                      filteredAnimals.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`${styles.optionItem} ${
                            selectedAnimalDetail === item
                              ? styles.optionItemActive
                              : ""
                          }`}
                          onClick={() => {
                            setSelectedAnimalDetail(item);
                            setIsAnimalOpen(false);
                          }}
                        >
                          {item}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.viewBtn}
            onClick={handleViewData}
          >
            View data
          </button>

          <button
            type="button"
            className={styles.addBtn}
            onClick={handleAddPostMortem}
          >
            <span aria-hidden="true">+</span>
            <span>Add Post Morterm</span>
          </button>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Reported By</th>
                <th scope="col">Date</th>
                <th scope="col">Case No</th>
                <th scope="col">Necropsy No</th>
                <th scope="col">Animal Reference</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}