"use client";

import { useState } from "react";
import "./animal vaccination history report.css";

const TABLE_COLUMNS = [
  "Vaccination ID",
  "Vaccine",
  "Vaccinated Date",
  "Vaccinated By",
];

function MultiSelectField({ id, label, options = [] }) {
  return (
    <div className="vaccinationField">
      <label id={`${id}-label`} className="vaccinationFieldLabel">
        {label}
      </label>
      <details className="vaccinationMultiSelect">
        <summary
          className="vaccinationSelectControl"
          aria-labelledby={`${id}-label`}
        >
          <span>Nothing Selected</span>
          <span className="vaccinationSelectCaret" aria-hidden="true" />
        </summary>
        <div className="vaccinationSelectMenu">
          {options.length > 0 ? (
            options.map((option) => (
              <label className="vaccinationOption" key={option}>
                <input type="checkbox" value={option} />
                <span>{option}</span>
              </label>
            ))
          ) : (
            <p className="vaccinationNoOptions">No options available</p>
          )}
        </div>
      </details>
    </div>
  );
}

export default function AnimalVaccinationHistoryReport() {
  const [search, setSearch] = useState("");

  const exportToExcel = () => {
    const csv = TABLE_COLUMNS.join(",") + "\r\n";
    const file = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "vaccination-usage-report.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
  };

  return (
    <section className="vaccinationReportPage">
      <div className="vaccinationFilterCard">
        <h1 className="vaccinationReportTitle">Vaccination Usage Report</h1>

        <div className="vaccinationFilterGrid">
          <div className="vaccinationField">
            <label className="vaccinationFieldLabel" htmlFor="vaccination-location">
              Location
            </label>
            <div className="vaccinationLocationSelect">
              <select id="vaccination-location" defaultValue="">
                <option value="">choose one of the following</option>
              </select>
              <span className="vaccinationSelectCaret" aria-hidden="true" />
            </div>
          </div>

          <MultiSelectField id="vaccination-farm" label="Farm" />
          <MultiSelectField id="vaccination-type" label="Animal Type" />
          <MultiSelectField id="vaccination-breed" label="Animal Breed" />
          <MultiSelectField id="vaccination-animal" label="Animal" />

          <button className="vaccinationViewButton" type="button">
            View
          </button>
        </div>
      </div>

      <div className="vaccinationTableCard">
        <div className="vaccinationTableToolbar">
          <button
            className="vaccinationExcelButton"
            type="button"
            onClick={exportToExcel}
          >
            Excel
          </button>
          <label className="vaccinationSearch">
            <span>Search:</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search vaccination records"
            />
          </label>
        </div>

        <div className="vaccinationTableScroll">
          <table className="vaccinationTable">
            <thead>
              <tr>
                {TABLE_COLUMNS.map((column, index) => (
                  <th
                    key={column}
                    scope="col"
                    className={index === 2 ? "vaccinationDateHeader" : ""}
                    aria-sort={index === 0 ? "ascending" : "none"}
                  >
                    <span>{column}</span>
                    <span
                      className={`vaccinationSortIcon ${
                        index === 0 ? "vaccinationSortActive" : ""
                      }`}
                      aria-hidden="true"
                    >
                      ▲
                      <br />
                      ▼
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="vaccinationEmptyRow">
                <td aria-hidden="true" />
                <td aria-hidden="true" />
                <td className="vaccinationEmptyState">
                  No data available in table
                </td>
                <td aria-hidden="true" />
              </tr>
            </tbody>
          </table>
        </div>

        <div className="vaccinationTableFooter">
          <span>Showing 0 to 0 of 0 entries</span>
          <nav className="vaccinationPagination" aria-label="Table pagination">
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