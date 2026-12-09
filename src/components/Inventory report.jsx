"use client";

import "./Inventory report.css";

const TABLE_HEADERS = [
  "Asset-Code",
  "Asset Name",
  "Page No",
  "Active",
  "Auction",
  "Destroy",
  "Expired",
  "Consumed",
  "Deleted",
  "Valuation of Active",
];

export default function InventoryReport() {
  return (
    <div className="inventoryReport">
      <section
        className="inventoryReportPanel"
        aria-labelledby="inventoryReportTitle"
      >
        <h1 id="inventoryReportTitle">Asset Management</h1>

        <form
          className="inventoryReportForm"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="inventoryFilterGrid">
            {["VS Office", "Basic Category", "Main Category"].map((label) => (
              <label className="inventoryFilterField" key={label}>
                <span>{label}</span>
                <select aria-label={label} defaultValue="">
                  <option value="">choose one of the following</option>
                </select>
              </label>
            ))}

            <button className="inventoryViewButton" type="submit">
              View data
            </button>
          </div>
        </form>

        <div
          className="inventoryReportTableWrap"
          role="region"
          aria-label="Asset management data"
          tabIndex="0"
        >
          <table className="inventoryReportTable">
            <thead>
              <tr>
                {TABLE_HEADERS.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody />
          </table>
        </div>
      </section>
    </div>
  );
}