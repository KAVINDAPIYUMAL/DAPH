"use client";

import { useState, useMemo, useCallback } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import styles from "./daily-tasks.module.css";

// TODO (Backend/API): Replace seed VS Office, User, Month & Daily Tasks Report rows with ASP.NET Core GET endpoints
const VS_OFFICE_OPTIONS = [
  { value: "ANURADHAPURAYA", label: "ANURADHAPURAYA" },
  { value: "POLONNARUWA", label: "POLONNARUWA" },
  { value: "KANDY", label: "KANDY" },
  { value: "KURUNEGALA", label: "KURUNEGALA" },
];

const USER_OPTIONS_BY_OFFICE = {
  ANURADHAPURAYA: [
    { value: "677360364V-ATAMPOLA", label: "677360364V-ATAMPOLA" },
    { value: "782145902V-BANDARA", label: "782145902V-BANDARA" },
  ],
  POLONNARUWA: [
    { value: "741298345V-KUMARIHAMI", label: "741298345V-KUMARIHAMI" },
  ],
  KANDY: [{ value: "815429110V-PERERA", label: "815429110V-PERERA" }],
  KURUNEGALA: [
    { value: "841120987V-JAYASINGHE", label: "841120987V-JAYASINGHE" },
  ],
};

const MONTH_OPTIONS = [
  { value: "January", label: "January" },
  { value: "February", label: "February" },
  { value: "March", label: "March" },
  { value: "April", label: "April" },
  { value: "May", label: "May" },
  { value: "June", label: "June" },
  { value: "July", label: "July" },
  { value: "August", label: "August" },
  { value: "September", label: "September" },
  { value: "October", label: "October" },
  { value: "November", label: "November" },
  { value: "December", label: "December" },
];

const INITIAL_REPORT_ENTRIES = [
  {
    id: 1,
    vsOffice: "ANURADHAPURAYA",
    user: "677360364V-ATAMPOLA",
    userName: "ATAMPOLA",
    year: "2023",
    month: "December",
    date: "2023-12-04",
    inTime: "08:30 AM",
    outTime: "04:30 PM",
    returnTime: "05:00 PM",
    placesVisited: "Atampola Dairy Farm, Galenbindunuwewa",
    vehicleDistance: "WP-PB-4410 / 28 KM",
    dutiesPerformed:
      "Farm 104 - S.M. Atampola, Dairy herd health check & clean milk advisory",
    specialTrainingsHrs: "2.0",
    specialFollowupHrs: "2.0",
    specialDataHrs: "1.0",
    devPigsHrs: "0.0",
    devChickensHrs: "0.0",
    devGoatsHrs: "1.0",
    devMeetingsHrs: "0.0",
    healthInvestigationHrs: "1.5",
    healthOtherHrs: "0.5",
    breedingPregnancyHrs: "0.5",
    breedingLaborHrs: "0.0",
    breedingIntrauterineHrs: "0.0",
    breedingOtherHrs: "0.0",
    societiesTimeHrs: "0.0",
    vaccinationHrs: "0.0",
    mobileServiceHrs: "0.0",
    otherHrs: "0.0",
  },
];

function extractShortUserName(userValue) {
  if (!userValue) return "";
  const parts = userValue.split("-");
  return parts.length > 1 ? parts.slice(1).join("-") : userValue;
}

export default function DailyTasksReportPage() {
  const [selectedVsOffice, setSelectedVsOffice] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("December");
  const [hasViewed, setHasViewed] = useState(false);
  const [reportRows, setReportRows] = useState([]);
  const [reportMeta, setReportMeta] = useState({
    heading: "",
    name: "",
    vsOffice: "",
  });
  const [statusFeedback, setStatusFeedback] = useState("");

  const userOptions = useMemo(() => {
    if (!selectedVsOffice) return [];
    return USER_OPTIONS_BY_OFFICE[selectedVsOffice] || [];
  }, [selectedVsOffice]);

  const handleVsOfficeChange = useCallback((nextOffice) => {
    setSelectedVsOffice(nextOffice);
    setSelectedUser("");
    setStatusFeedback("");
  }, []);

  const handleUserChange = useCallback((nextUser) => {
    setSelectedUser(nextUser);
    setStatusFeedback("");
  }, []);

  const handleMonthChange = useCallback((nextMonth) => {
    setSelectedMonth(nextMonth);
    setStatusFeedback("");
  }, []);

  const handleViewReport = () => {
    if (!selectedVsOffice || !selectedUser || !selectedMonth) {
      setStatusFeedback("Please select VS Office, User, and Month first.");
      return;
    }

    // TODO (Backend/API): Call ASP.NET Core GET endpoint with selectedVsOffice, selectedUser, selectedMonth
    const matching = INITIAL_REPORT_ENTRIES.filter(
      (entry) =>
        entry.vsOffice === selectedVsOffice &&
        entry.user === selectedUser &&
        entry.month === selectedMonth,
    );

    const resolvedName =
      matching[0]?.userName || extractShortUserName(selectedUser);
    const resolvedYear = matching[0]?.year || "2023";

    setHasViewed(true);
    setReportRows(matching);
    setReportMeta({
      heading: `${resolvedYear} ${selectedMonth} Daily Tasks Data`,
      name: resolvedName,
      vsOffice: selectedVsOffice,
    });
    setStatusFeedback("");
  };

  const handlePrint = () => {
    if (!hasViewed) {
      setStatusFeedback(
        "Please select VS Office, User, and Month and click View before printing.",
      );
      return;
    }
    window.print();
  };

  return (
    <div className={styles.pageStack}>
      {/* Filter Card */}
      <div className={`${styles.mainCard} ${styles.noPrint}`}>
        <PageHeader title="Daily Tasks Report" />

        <div className={styles.filterGridRow}>
          <div className={styles.fieldGroup}>
            <SearchableSelect
              id="dailyReportVsOfficeSelect"
              label="VS Office"
              options={VS_OFFICE_OPTIONS}
              value={selectedVsOffice}
              onChange={handleVsOfficeChange}
              placeholder="choose one of the following"
            />
          </div>

          <div className={styles.fieldGroup}>
            <SearchableSelect
              id="dailyReportUserSelect"
              label="User"
              options={userOptions}
              value={selectedUser}
              onChange={handleUserChange}
              placeholder="choose one of the following"
            />
          </div>

          <div className={styles.fieldGroup}>
            <SearchableSelect
              id="dailyReportMonthSelect"
              label="Month"
              options={MONTH_OPTIONS}
              value={selectedMonth}
              onChange={handleMonthChange}
              placeholder="December"
            />
          </div>
        </div>

        <div className={styles.viewBtnRow}>
          <button
            type="button"
            onClick={handleViewReport}
            className={styles.viewCrimsonBtn}
          >
            View
          </button>
        </div>

        {statusFeedback && (
          <p className={styles.feedbackText}>{statusFeedback}</p>
        )}
      </div>

      {/* Print Action Strip Card */}
      <div
        className={`${styles.mainCard} ${styles.printStripCard} ${styles.noPrint}`}
      >
        <button
          type="button"
          onClick={handlePrint}
          className={styles.printOutlineBtn}
        >
          Print
        </button>
      </div>

      {/* Report Metadata & Multi-Level Grouped Table Card (empty white card before View is clicked) */}
      <div className={`${styles.reportCard} ${styles.printableReportArea}`}>
        {hasViewed && (
          <>
            <div className={styles.metaHeaderBlock}>
              <h2 className={styles.reportSubHeading}>{reportMeta.heading}</h2>
              <p className={styles.metaLine}>Name : {reportMeta.name}</p>
              <p className={styles.metaLine}>
                VS Office : {reportMeta.vsOffice}
              </p>
            </div>

            <div className={styles.tableScrollWrap}>
              <table className={styles.reportTable}>
                <thead>
                  {/* Row 1: Top Group Headers */}
                  <tr>
                    <th rowSpan={2} className={styles.thDate}>
                      Date
                    </th>
                    <th colSpan={3} className={styles.thGroup}>
                      Time
                    </th>
                    <th rowSpan={2} className={styles.thPlaces}>
                      Places Visited
                    </th>
                    <th rowSpan={2} className={styles.thVehicle}>
                      Vehicle NO/ Distance (KM)
                    </th>
                    <th rowSpan={2} className={styles.thDuties}>
                      Description of duties performed, farm number,
                      farmer&apos;s name, address
                    </th>
                    <th colSpan={3} className={styles.thGroup}>
                      1. Special dairy farm development (24 hours or 4 half days
                      are mandatory)
                    </th>
                    <th colSpan={4} className={styles.thGroup}>
                      2. Development (12 hours or 2 half days)
                    </th>
                    <th colSpan={2} className={styles.thGroup}>
                      3. Animal Health (12 hours or 2 half days)
                    </th>
                    <th colSpan={4} className={styles.thGroup}>
                      4. Animal Breeding (12 hours or 2 half days are mandatory)
                    </th>
                    <th className={styles.thGroup}>
                      5. Animal Production Societies (12 hours or 2 half days
                      are mandatory)
                    </th>
                    <th rowSpan={2} className={styles.thSub}>
                      Vaccination (Hrs)
                    </th>
                    <th rowSpan={2} className={styles.thSub}>
                      Mobile Service (Hrs)
                    </th>
                    <th rowSpan={2} className={styles.thSub}>
                      Other (Hrs)
                    </th>
                  </tr>

                  {/* Row 2: Sub-Column Headers */}
                  <tr>
                    <th className={styles.thSub}>In Time</th>
                    <th className={styles.thSub}>Out Time</th>
                    <th className={styles.thSub}>Return Time</th>

                    <th className={styles.thSub}>Farmer trainings (Hrs)</th>
                    <th className={styles.thSub}>On-farm follow-up (Hrs)</th>
                    <th className={styles.thSub}>
                      Data collection and computerization (Hrs)
                    </th>

                    <th className={styles.thSub}>Pigs (Hrs)</th>
                    <th className={styles.thSub}>Chickens (Hrs)</th>
                    <th className={styles.thSub}>Goats (Hrs)</th>
                    <th className={styles.thSub}>Meetings (Hrs)</th>

                    <th className={styles.thSub}>
                      Investigation and detection of animal diseases (Hrs)
                    </th>
                    <th className={styles.thSub}>Other (Hrs)</th>

                    <th className={styles.thSub}>Pregnancy screening (Hrs)</th>
                    <th className={styles.thSub}>Difficult labor (Hrs)</th>
                    <th className={styles.thSub}>
                      Intrauterine reproduction (Hrs)
                    </th>
                    <th className={styles.thSub}>Other (Hrs)</th>

                    <th className={styles.thSub}>Time (Hrs)</th>
                  </tr>
                </thead>

                <tbody>
                  {reportRows.length === 0 ? (
                    <tr>
                      <td colSpan={24} className={styles.emptyRowCell} />
                    </tr>
                  ) : (
                    reportRows.map((row) => (
                      <tr key={row.id}>
                        <td>{row.date}</td>
                        <td>{row.inTime}</td>
                        <td>{row.outTime}</td>
                        <td>{row.returnTime}</td>
                        <td>{row.placesVisited}</td>
                        <td>{row.vehicleDistance}</td>
                        <td className={styles.leftTextCell}>
                          {row.dutiesPerformed}
                        </td>
                        <td>{row.specialTrainingsHrs}</td>
                        <td>{row.specialFollowupHrs}</td>
                        <td>{row.specialDataHrs}</td>
                        <td>{row.devPigsHrs}</td>
                        <td>{row.devChickensHrs}</td>
                        <td>{row.devGoatsHrs}</td>
                        <td>{row.devMeetingsHrs}</td>
                        <td>{row.healthInvestigationHrs}</td>
                        <td>{row.healthOtherHrs}</td>
                        <td>{row.breedingPregnancyHrs}</td>
                        <td>{row.breedingLaborHrs}</td>
                        <td>{row.breedingIntrauterineHrs}</td>
                        <td>{row.breedingOtherHrs}</td>
                        <td>{row.societiesTimeHrs}</td>
                        <td>{row.vaccinationHrs}</td>
                        <td>{row.mobileServiceHrs}</td>
                        <td>{row.otherHrs}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
