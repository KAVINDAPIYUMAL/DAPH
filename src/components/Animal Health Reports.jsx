
"use client";

import { Fragment, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchableSelect from "@/components/SearchableSelect";
import "./Animal Health reports.css";

const DISTRICT_OFFICES = {
  Anuradhapura: ["Anuradhapura", "Nochchiyagama", "Thambuttegama"],
  Polonnaruwa: ["Polonnaruwa", "Hingurakgoda", "Medirigiriya"],
};

export default function DetailedAnimalHealthReport() {
  const [district, setDistrict] = useState("");
  const [office, setOffice] = useState("");
  const [month, setMonth] = useState("December");

  const offices = useMemo(
    () => DISTRICT_OFFICES[district] ?? [],
    [district],
  );

  const exportExcel = () => {
    const link = document.createElement("a");
    const csv = "Detailed Animal Health Report";
    const blob = new Blob(["\ufeff" + csv], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = "Detailed-Animal-Health-Report.xls";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main className="global-wrapper" style={{ flex: 1 }}>
        <div className="container">
          <main className="animal-report-page">

      {/* Filter Section */}
      <section className="report-filter">
        <div className="filter-grid">

          <div className="filter-group">
            <SearchableSelect
              id="report-district"
              label="District"
              options={Object.keys(DISTRICT_OFFICES)}
              value={district}
              onChange={(districtName) => {
                setDistrict(districtName);
                setOffice("");
              }}
              placeholder="choose one of the following"
            />
          </div>

          <div className="filter-group">
            <SearchableSelect
              id="report-vs-office"
              label="VS Office"
              options={offices}
              value={office}
              onChange={setOffice}
              placeholder="choose one of the following"
            />
          </div>

          <div className="filter-group">
            <SearchableSelect
              id="report-month"
              label="Month"
              options={[
                "January", "February", "March", "April",
                "May", "June", "July", "August",
                "September", "October", "November", "December"
              ]}
              value={month}
              onChange={setMonth}
            />
          </div>

        </div>

        <button className="view-data-btn">View data</button>
      </section>

      {/* Report Section */}
      <section className="report-container">

        <h3 className="report-main-title">
          DETAILED ANIMAL HEALTH REPORT
        </h3>

        <div className="excel-section">
          <button className="excel-btn" onClick={exportExcel}>Excel</button>
        </div>

        {/* 1. Immunization Programme */}
        <div className="report-content">

          <h5 className="immunization-heading">1. IMMUNIZATION PROGRAMME</h5>

          {/* 1.1 Field Vaccination */}
          <p className="sub-heading vaccination-sub-heading">1.1 Field Vaccination</p>

          <div className="table-wrapper">
            <table className="report-table vaccination-table">
              <thead>
                <tr>
                  <th rowSpan="2"></th>
                  <th colSpan="6">No. of animals vaccinated</th>
                </tr>
                <tr>
                  <th>Cattle</th>
                  <th>Buffalo</th>
                  <th>Goat</th>
                  <th>Sheep</th>
                  <th>Swine</th>
                  <th>Avian</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>

          {/* 1.2 Vaccine Return */}
          <p className="sub-heading report-sub-heading">1.2 Vaccine Return</p>

          <div className="table-wrapper">
            <table className="report-table vaccine-return-table">
              <colgroup>
                <col style={{ width: "8%" }} />
                <col style={{ width: "7%" }} />
                <col style={{ width: "17%" }} />
                <col style={{ width: "20%" }} />
                <col style={{ width: "7%" }} />
                <col style={{ width: "7%" }} />
                <col style={{ width: "13%" }} />
                <col style={{ width: "10.5%" }} />
                <col style={{ width: "10.5%" }} />
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan="2">Type of<br />Vaccine</th>
                  <th rowSpan="2">Asset<br />Reference</th>
                  <th rowSpan="2" className="opening-doses-heading">
                    <span>No. of Doses at the</span>
                    <span>Beginning of the Month</span>
                  </th>
                  <th rowSpan="2">
                    <span>No. of Doses Received</span>
                    <span>During the Month</span>
                  </th>
                  <th colSpan="2">Doeses Used</th>
                  <th rowSpan="2">No. of Doses Spoilt/ Damaged</th>
                  <th colSpan="2" className="balance-doses-heading">
                    <span>Balance Doses at the End</span>
                    <span>of the Month</span>
                  </th>
                </tr>
                <tr>
                  <th>Batch<br />No.</th>
                  <th>No. of<br />Doses</th>
                  <th>Batch No.</th>
                  <th>No. Doses</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>

          {/* 2. Disease Notification */}
          <h5 className="section-heading disease-notification-heading">
            2. DISEASE NOTIFICATION
          </h5>

          {/* 2.1 Obligatory Reporting */}
          <p className="sub-heading report-sub-heading obligatory-sub-heading">2.1 Obligatory Reporting</p>

          <div className="table-wrapper">
            <table className="report-table obligatory-table">
              <thead>
                <tr>
                  <th>Disease</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Suspected</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody />
            </table>
          </div>

          <hr className="obligatory-divider" />

          {/* 2.2 Disease Occurrence Report */}
          <p className="sub-heading report-sub-heading disease-occurrence-sub-heading">
            2.2 Disease Occurrence Report
          </p>

          <div className="table-wrapper">
            <table className="report-table disease-table">
              <thead>
                <tr>
                  <th rowSpan="3">No.</th>
                  <th rowSpan="3">Disease</th>
                  <th colSpan="10">Species</th>
                </tr>
                <tr>
                  <th colSpan="2">Cattle</th>
                  <th colSpan="2">Buffalo</th>
                  <th colSpan="2">Goat/ Sheep</th>
                  <th colSpan="2">Pig</th>
                  <th colSpan="2">Avian</th>
                </tr>
                <tr>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Fragment key={index}>
                      <th>Cases*</th>
                      <th>Deaths</th>
                    </Fragment>
                  ))}
                </tr>
              </thead>
              <tbody />
            </table>
          </div>

          <p className="report-note">
            *Cases means the number of animals or birds affected which
            includes the total number of sick and dead individuals and
            <strong> NOT </strong>the number of farms involved.
          </p>

        </div>
      </section>
          </main>
        </div>
      </main>
      <Footer />
    </div>
  );
}
