"use client";

import { useState } from "react";
import "./animal sold report.css";

const VS_OFFICES = [
  "Anuradhapura",
  "Nochchiyagama",
  "Thambuttegama",
  "Polonnaruwa",
  "Hingurakgoda",
  "Medirigiriya",
];

const FARM_DETAILS = [
  "Anuradhapura",
  "Nochchiyagama",
  "Thambuttegama",
  "Polonnaruwa",
  "Hingurakgoda",
  "Medirigiriya",
];

export default function AnimalSoldReport() {
  const [vsOffice, setVsOffice] = useState("");
  const [farm, setFarm] = useState("");

  return (
    <div className="animalSoldReport">
      <section className="soldReportFilter" aria-labelledby="soldReportTitle">
        <h1 id="soldReportTitle">Animal Sold Details</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <div className="soldFilterGrid">
            <label className="soldFilterField">
              <span>VS Office</span>
              <select
                value={vsOffice}
                onChange={(event) => setVsOffice(event.target.value)}
              >
                <option value="">choose one of the following</option>
                {VS_OFFICES.map((office) => (
                  <option key={office} value={office}>
                    {office}
                  </option>
                ))}
              </select>
            </label>

            <label className="soldFilterField">
              <span>Farm Details</span>
              <select
                value={farm}
                onChange={(event) => setFarm(event.target.value)}
              >
                <option value="">choose one of the following</option>
                {FARM_DETAILS.map((detail) => (
                  <option key={detail} value={detail}>
                    {detail}
                  </option>
                ))}
              </select>
            </label>

            <button className="soldViewButton" type="submit">
              View data
            </button>
          </div>
        </form>

        <section className="soldReportTableBox" aria-label="Animal sold data">
          <table className="soldReportTable">
            <thead>
              <tr>
                <th>Farm Reg.</th>
                <th>Animal Reg.</th>
                <th>Type</th>
                <th>Sold Date</th>
                <th>Animal Count</th>
              </tr>
            </thead>
            <tbody />
          </table>
        </section>
      </section>
    </div>
  );
}