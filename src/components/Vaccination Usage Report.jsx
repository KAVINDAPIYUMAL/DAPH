"use client";

import { useEffect, useRef, useState } from "react";
import "./Vaccination Usage Report.css";

const TABLE_COLUMNS = [
  "SUB CATEGORY ID",
  "SUB CATEGORY TEXT",
  "IN STOCK",
  "CONSUMED",
  "REMAING",
];

const LOCATIONS = [
  "ADMINISTRATIVE HEAD OFFICE",
  "ANURADHAPURA DISTRICT VETERINARY SURGEON OFFICE",
  "POLONNARUWA DISTRICT VETERINARY SURGEON OFFICE",
  "ANURADHAPURA (CNP) VETERINARY SURGEON OFFICE",
  "ANURADHAPURA (ENP) VETERINARY SURGEON OFFICE",
  "GALENBINDUNUWEWA VETERINARY SURGEON OFFICE",
  "GALNEWA VETERINARY SURGEON OFFICE",
  "HOROWPATHANA VETERINARY SURGEON OFFICE",
  "IPALOGAMA VETERINARY SURGEON OFFICE",
  "KAHATAGASDIGILIYA VETERINARY SURGEON OFFICE",
  "KEBITHIGOLLAWA VETERINARY SURGEON OFFICE",
  "KEKIRAWA VETERINARY SURGEON OFFICE",
  "MEDAWACHCHIYA VETERINARY SURGEON OFFICE",
  "MIHINTHALE VETERINARY SURGEON OFFICE",
  "NACHCHADUWA VETERINARY SURGEON OFFICE",
  "NOCHCHIYAGAMA VETERINARY SURGEON OFFICE",
  "PADAVIYA VETERINARY SURGEON OFFICE",
  "PALAGALA VETERINARY SURGEON OFFICE",
  "PALUGASWEWA VETERINARY SURGEON OFFICE",
  "RAJANGANAYA VETERINARY SURGEON OFFICE",
  "RAMBEWA VETERINARY SURGEON OFFICE",
  "THAMBUTHTHEGAMA VETERINARY SURGEON OFFICE",
  "THALAWA VETERINARY SURGEON OFFICE",
  "THIRAPPANE VETERINARY SURGEON OFFICE",
  "WILACHCHIYA VETERINARY SURGEON OFFICE",
  "DIMBULAGALA VETERINARY SURGEON OFFICE",
  "ELAHERA VETERINARY SURGEON OFFICE",
  "LANKAPURA VETERINARY SURGEON OFFICE",
  "MEDIRIGIRIYA VETERINARY SURGEON OFFICE",
  "HINGURAKGODA VETERINARY SURGEON OFFICE",
  "THAMANKADUWA VETERINARY SURGEON OFFICE",
  "WELIKANDA VETERINARY SURGEON OFFICE",
  "ACCOUNT HEAD OFFICE",
  "DEVELOPMENT HEAD OFFICE",
  "OTHER HEAD OFFICE",
  "MINNERIYA VETERINARY SURGEON OFFICE",
  "POLONNARUWA VETERINARY SURGEON OFFICE",
  "BAKAMOONA VETERINARY SURGEON OFFICE",
  "THIRAPPANE ATTACHED FARMS",
  "ANURADHAPURA VETERINARY HOSPITAL",
];

const LOCATION_SUFFIXES = [
  " DISTRICT VETERINARY SURGEON OFFICE",
  " VETERINARY SURGEON OFFICE",
  " HEAD OFFICE",
  " ATTACHED FARMS",
  " VETERINARY HOSPITAL",
];

function getLocationParts(location) {
  const suffix = LOCATION_SUFFIXES.find((part) => location.endsWith(part));

  if (!suffix) {
    return { name: location, description: "" };
  }

  return {
    name: location.slice(0, -suffix.length),
    description: suffix.trim(),
  };
}

export default function VaccinationUsageReport() {
  const [search, setSearch] = useState("");
  const [isActiveSortArrowVisible, setIsActiveSortArrowVisible] =
    useState(true);
  const [location, setLocation] = useState("");
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const locationPickerRef = useRef(null);
  const locationTriggerRef = useRef(null);
  const locationOptionRefs = useRef([]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        locationPickerRef.current &&
        !locationPickerRef.current.contains(event.target)
      ) {
        setIsLocationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (isLocationOpen) {
      locationOptionRefs.current[0]?.focus();
    }
  }, [isLocationOpen]);

  const handleLocationOptionKeyDown = (event, index) => {
    let nextIndex;

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % LOCATIONS.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + LOCATIONS.length) % LOCATIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = LOCATIONS.length - 1;
    } else if (event.key === "Escape") {
      setIsLocationOpen(false);
      locationTriggerRef.current?.focus();
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      locationOptionRefs.current[nextIndex]?.focus();
    }
  };

  const selectLocation = (selectedLocation) => {
    setLocation(selectedLocation);
    setIsLocationOpen(false);
    locationTriggerRef.current?.focus();
  };
  const selectedLocationParts = location ? getLocationParts(location) : null;

  const exportToExcel = () => {
    const csv = `${TABLE_COLUMNS.join(",")}\r\n`;
    const file = new Blob(["\ufeff", csv], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "vaccination-usage-report.xls";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
  };

  return (
    <section className="vaccinationUsageReport">
      <div className="vaccinationUsageFilterCard">
        <h1 className="vaccinationUsageTitle">Vaccination Usage Report</h1>

        <form
          className="vaccinationUsageFilterGrid"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="vaccinationUsageField">
            <span id="vaccinationUsageLocationLabel">Location</span>
            <div
              className="vaccinationUsageLocationPicker"
              ref={locationPickerRef}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsLocationOpen(false);
                }
              }}
            >
              <button
                ref={locationTriggerRef}
                className="vaccinationUsageLocationTrigger"
                type="button"
                role="combobox"
                aria-labelledby="vaccinationUsageLocationLabel"
                aria-controls="vaccinationUsageLocationOptions"
                aria-expanded={isLocationOpen}
                aria-haspopup="listbox"
                onClick={() => setIsLocationOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    setIsLocationOpen(true);
                  } else if (event.key === "Escape") {
                    setIsLocationOpen(false);
                  }
                }}
              >
                {selectedLocationParts ? (
                  <span className="vaccinationUsageLocationValue">
                    <strong>{selectedLocationParts.name}</strong>
                    <span> {selectedLocationParts.description}</span>
                  </span>
                ) : (
                  <span className="vaccinationUsageLocationPlaceholder">
                    choose one of the following
                  </span>
                )}
                <span
                  className="vaccinationUsageLocationCaret"
                  aria-hidden="true"
                />
              </button>

              {isLocationOpen && (
                <div
                  className="vaccinationUsageLocationOptions"
                  id="vaccinationUsageLocationOptions"
                  role="listbox"
                  aria-labelledby="vaccinationUsageLocationLabel"
                >
                  {LOCATIONS.map((option, index) => {
                    const { name, description } = getLocationParts(option);

                    return (
                      <button
                        key={option}
                        ref={(element) => {
                          locationOptionRefs.current[index] = element;
                        }}
                        className={`vaccinationUsageLocationOption ${
                          location === option
                            ? "vaccinationUsageLocationOptionSelected"
                            : ""
                        }`}
                        type="button"
                        role="option"
                        aria-selected={location === option}
                        onClick={() => selectLocation(option)}
                        onKeyDown={(event) =>
                          handleLocationOptionKeyDown(event, index)
                        }
                      >
                        <strong>{name}</strong>
                        <span>{description}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <label className="vaccinationUsageField">
            <span>Sub Category</span>
            <select defaultValue="" aria-label="Sub Category">
              <option value="">choose one of the following</option>
            </select>
          </label>

          <label className="vaccinationUsageField">
            <span>Start Date</span>
            <input
              type="text"
              defaultValue="2026/01/01"
              aria-label="Start Date"
            />
          </label>

          <label className="vaccinationUsageField">
            <span>End Date</span>
            <input
              type="text"
              defaultValue="2026/12/09"
              aria-label="End Date"
            />
          </label>

          <button className="vaccinationUsageViewButton" type="submit">
            View
          </button>
        </form>
      </div>

      <div className="vaccinationUsageTableCard">
        <div className="vaccinationUsageToolbar">
          <button
            className="vaccinationUsageExcelButton"
            type="button"
            onClick={exportToExcel}
          >
            Excel
          </button>
          <label className="vaccinationUsageSearch">
            <span>Search:</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search vaccination usage"
            />
          </label>
        </div>

        <div className="vaccinationUsageTableScroll">
          <table className="vaccinationUsageTable">
            <thead>
              <tr>
                {TABLE_COLUMNS.map((column, index) => (
                  <th
                    key={column}
                    scope="col"
                    aria-sort={index === 0 ? "ascending" : "none"}
                  >
                    <span>{column}</span>
                    {index === 0 ? (
                      <button
                        className="vaccinationUsageSortIcon vaccinationUsageSortActive vaccinationUsageSortToggle"
                        type="button"
                        aria-label={`${
                          isActiveSortArrowVisible ? "Hide" : "Show"
                        } ${column} arrow`}
                        aria-pressed={isActiveSortArrowVisible}
                        onClick={() =>
                          setIsActiveSortArrowVisible((visible) => !visible)
                        }
                      >
                        {isActiveSortArrowVisible ? "▲" : ""}
                      </button>
                    ) : (
                      <span
                        className="vaccinationUsageSortIcon"
                        aria-hidden="true"
                      >
                        ▲<br />▼
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="vaccinationUsageEmptyState" colSpan="5">
                  No data available in table
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="vaccinationUsageTableFooter">
          <span>Showing 0 to 0 of 0 entries</span>
          <nav aria-label="Table pagination">
            <button type="button" disabled>
              Previous
            </button>
            <button type="button" disabled>
              Next
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}