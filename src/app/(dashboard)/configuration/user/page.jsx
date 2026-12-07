"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import SearchableSelect from "@/components/SearchableSelect";
import ActionButton from "@/components/ActionButton";
import Modal from "@/components/Modal";
import DataTable from "@/components/DataTable";
import styles from "./user-configuration.module.css";

// TODO (Backend/API): Replace test employee records, lock logs & lookup lists with ASP.NET Core GET endpoints
const PRIVILEGE_MODULES = [
  "CAPEX BUDGET REQUEST",
  "CAPEX BUDGET CLAIM REQUEST",
  "OPEX BUDGET CLAIM REQUEST",
  "COMMON DEPOSIT CLAIM REQUEST",
  "COMMERCIAL ADVANCED CLAIM REQUEST",
  "ADVANCED B PAYMENT CLAIM REQUEST",
  "SUB IMPREST REQUEST",
  "SUB IMPREST CLAIM REQUEST",
  "EMPLOYEE SALARY REQUEST",
  "DEPARTMENT SALARY REQUEST",
  "ACCOUNT ADMINISTRATION",
  "FARM MANAGEMENT",
  "INVENTORY MANAGEMENT",
  "SOFTWARE MANAGEMENT",
  "USER MANAGEMENT",
];

const FIVE_OFFICE_CATEGORIES = [
  "VETERINARY HOSPITAL",
  "ATTACHED FARMS",
  "DISTRICT VETERINARY SURGEON OFFICE",
  "HEAD OFFICE",
  "VETERINARY SURGEON OFFICE",
];

const SIX_OFFICE_CATEGORIES_PROCESS_VIEW = [
  "ATTACHED FARMS",
  "DISTRICT VETERINARY SURGEON OFFICE",
  "HEAD OFFICE",
  "VETERINARY SURGEON OFFICE",
  "VETERINARY HOSPITAL",
];

const MODULE_PRIVILEGE_DEFINITIONS = {
  "CAPEX BUDGET CLAIM REQUEST": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
    { officeCategory: "N/A", privilege: "Data Entry" },
  ],
  "OPEX BUDGET CLAIM REQUEST": [
    { officeCategory: "N/A", privilege: "Data Entry" },
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
  ],
  "COMMON DEPOSIT CLAIM REQUEST": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
    { officeCategory: "N/A", privilege: "Data Entry" },
  ],
  "COMMERCIAL ADVANCED CLAIM REQUEST": [
    { officeCategory: "N/A", privilege: "Data Entry" },
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
  ],
  "ADVANCED B PAYMENT CLAIM REQUEST": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
    { officeCategory: "N/A", privilege: "Data Entry" },
  ],
  "SUB IMPREST REQUEST": [
    { officeCategory: "N/A", privilege: "Data Entry" },
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
  ],
  "SUB IMPREST CLAIM REQUEST": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
    { officeCategory: "N/A", privilege: "Data Entry" },
  ],
  "EMPLOYEE SALARY REQUEST": [
    { officeCategory: "N/A", privilege: "Data Entry" },
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    ...SIX_OFFICE_CATEGORIES_PROCESS_VIEW.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
  ],
  "DEPARTMENT SALARY REQUEST": [
    { officeCategory: "N/A", privilege: "Process" },
  ],
  "ACCOUNT ADMINISTRATION": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "View",
    })),
    { officeCategory: "N/A", privilege: "Admin" },
  ],
  "FARM MANAGEMENT": [
    { officeCategory: "VETERINARY SURGEON OFFICE", privilege: "Admin" },
    { officeCategory: "VETERINARY HOSPITAL", privilege: "Admin" },
    { officeCategory: "VETERINARY SURGEON OFFICE", privilege: "Data Entry" },
    { officeCategory: "VETERINARY HOSPITAL", privilege: "Data Entry" },
    { officeCategory: "VETERINARY SURGEON OFFICE", privilege: "Process" },
    { officeCategory: "VETERINARY HOSPITAL", privilege: "Process" },
  ],
  "INVENTORY MANAGEMENT": [
    ...FIVE_OFFICE_CATEGORIES.map((officeCategory) => ({
      officeCategory,
      privilege: "Process",
    })),
    { officeCategory: "N/A", privilege: "Admin" },
  ],
  "SOFTWARE MANAGEMENT": [{ officeCategory: "N/A", privilege: "Admin" }],
  "USER MANAGEMENT": [
    { officeCategory: "ATTACHED FARMS", privilege: "Admin" },
    {
      officeCategory: "DISTRICT VETERINARY SURGEON OFFICE",
      privilege: "Admin",
    },
    { officeCategory: "HEAD OFFICE", privilege: "Admin" },
    { officeCategory: "N/A", privilege: "Admin" },
    { officeCategory: "SLT", privilege: "Admin" },
    { officeCategory: "VETERINARY SURGEON OFFICE", privilege: "Admin" },
    { officeCategory: "VETERINARY HOSPITAL", privilege: "Admin" },
  ],
};

function getRowsForModule(modName) {
  if (MODULE_PRIVILEGE_DEFINITIONS[modName]) {
    return MODULE_PRIVILEGE_DEFINITIONS[modName];
  }
  return [
    { officeCategory: "N/A", privilege: "Admin" },
    { officeCategory: "N/A", privilege: "Process" },
  ];
}

const DESIGNATION_OPTIONS = [
  {
    value: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    label: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
  },
  {
    value: "DEPUTY DIRECTOR ANIMAL HEALTH",
    label: "DEPUTY DIRECTOR ANIMAL HEALTH",
  },
  { value: "VETERINARY SURGEON", label: "VETERINARY SURGEON" },
  { value: "PROVINCIAL DIRECTOR", label: "PROVINCIAL DIRECTOR" },
  { value: "MANAGEMENT SERVICE OFFICER", label: "MANAGEMENT SERVICE OFFICER" },
  { value: "DISPENSARY ASSISTANT", label: "DISPENSARY ASSISTANT" },
  { value: "CARETAKER", label: "CARETAKER" },
  { value: "LABOURER", label: "LABOURER" },
  { value: "DRIVER", label: "DRIVER" },
  { value: "WATCHER", label: "WATCHER" },
  { value: "KKS", label: "KKS" },
];

const OFFICE_CATEGORY_OPTIONS = [
  { value: "VETERINARY SURGEON OFFICE", label: "VETERINARY SURGEON OFFICE" },
  { value: "ATTACHED FARMS", label: "ATTACHED FARMS" },
  { value: "HEAD OFFICE", label: "HEAD OFFICE" },
  { value: "PROVINCIAL OFFICE", label: "PROVINCIAL OFFICE" },
  { value: "GOVERNMENT FARM", label: "GOVERNMENT FARM" },
];

const LOCATION_OPTIONS = [
  { value: "THALAWA", label: "THALAWA" },
  { value: "THIRAPPANE", label: "THIRAPPANE" },
  { value: "KAHATAGASDIGILIYA", label: "KAHATAGASDIGILIYA" },
  { value: "KANDY CENTRAL", label: "KANDY CENTRAL" },
  { value: "PERADENIYA", label: "PERADENIYA" },
];

const AREA_CODE_OPTIONS = [
  { value: "7148", label: "7148" },
  { value: "7149", label: "7149" },
  { value: "8100", label: "8100" },
];

const SUBJECT_CODE_OPTIONS = [
  { value: "0", label: "0" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
];

const PRIVILEGED_OFFICES_OPTIONS = [
  { value: "ALL OFFICES", label: "ALL OFFICES" },
  { value: "THALAWA", label: "THALAWA" },
  { value: "THIRAPPANE", label: "THIRAPPANE" },
  { value: "KAHATAGASDIGILIYA", label: "KAHATAGASDIGILIYA" },
  { value: "PERADENIYA", label: "PERADENIYA" },
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseYMD(str) {
  const parts = String(str || "").split("/");
  if (parts.length === 3) {
    const y = Number(parts[0]);
    const m = Number(parts[1]) - 1;
    const d = Number(parts[2]);
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
      const candidate = new Date(y, m, d);
      if (
        candidate.getFullYear() === y &&
        candidate.getMonth() === m &&
        candidate.getDate() === d
      ) {
        return candidate;
      }
    }
  }
  return new Date(2026, 10, 30);
}

function formatYMD(dateObj) {
  const y = String(dateObj.getFullYear()).padStart(4, "0");
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}/${m}/${d}`;
}

function getDecadeStartForYear(yr) {
  return Math.floor(yr / 10) * 10;
}

function buildDecadeYears(decadeStart) {
  const items = [];
  for (let offset = -1; offset <= 10; offset += 1) {
    const yr = decadeStart + offset;
    items.push({
      year: yr,
      label: String(yr),
      muted: offset === -1 || offset === 10,
    });
  }
  return items;
}

function buildMonthDays(year, month) {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i -= 1) {
    const dayNum = daysInPrevMonth - i;
    cells.push({
      dateStr: formatYMD(new Date(year, month - 1, dayNum)),
      day: dayNum,
      muted: true,
    });
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      dateStr: formatYMD(new Date(year, month, d)),
      day: d,
      muted: false,
    });
  }

  const trailingNeeded = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailingNeeded; d += 1) {
    cells.push({
      dateStr: formatYMD(new Date(year, month + 1, d)),
      day: d,
      muted: true,
    });
  }

  return cells;
}

function createDefaultPrivilegeState(preselectedMap = {}) {
  const state = {};
  PRIVILEGE_MODULES.forEach((modName) => {
    const rows = getRowsForModule(modName);
    state[modName] = rows.map((rowDef, idx) => {
      const existing =
        preselectedMap[modName] && preselectedMap[modName][idx]
          ? preselectedMap[modName][idx]
          : {};
      return {
        officeCategory: rowDef.officeCategory,
        privilege: rowDef.privilege,
        privilegedOffice: existing.privilegedOffice || "",
        granted: Boolean(existing.granted),
      };
    });
  });
  return state;
}

const INITIAL_EMPLOYEES = [
  {
    nic: "196963100815",
    displayLabel: "196963100815-LAKSHMI",
    designationTag: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    name: "M.P.R.LAKSHMI",
    callingName: "LAKSHMI",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    contactNumber: "025-2276561",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "THALAWA",
    areaCode: "7148",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState({
      "FARM MANAGEMENT": {
        0: { granted: true },
        4: { granted: true },
      },
    }),
  },
  {
    nic: "197552201716",
    displayLabel: "197552201716-RAJAPAKSHA",
    designationTag: "DEPUTY DIRECTOR ANIMAL HEALTH",
    name: "K.M. RAJAPAKSHA",
    callingName: "RAJAPAKSHA",
    designation: "DEPUTY DIRECTOR ANIMAL HEALTH",
    contactNumber: "081-2388112",
    extensionNumber: "214",
    officeCategory: "HEAD OFFICE",
    location: "PERADENIYA",
    areaCode: "8100",
    subjectCode: "1",
    technicianCode: "TC-02",
    locked: false,
    assignedModules: ["CAPEX BUDGET REQUEST", "USER MANAGEMENT"],
    privileges: createDefaultPrivilegeState({
      "CAPEX BUDGET REQUEST": {
        0: { granted: true },
      },
      "USER MANAGEMENT": {
        2: { granted: true },
        3: { granted: true },
      },
    }),
  },
  {
    nic: "197626101449",
    displayLabel: "197626101449-DISSANAYAKA",
    designationTag: "CARETAKER",
    name: "W.M. DISSANAYAKA",
    callingName: "DISSANAYAKA",
    designation: "CARETAKER",
    contactNumber: "025-2244890",
    extensionNumber: "",
    officeCategory: "GOVERNMENT FARM",
    location: "KAHATAGASDIGILIYA",
    areaCode: "7149",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "197726403764",
    displayLabel: "197726403764-SENAVIRATHNA",
    designationTag: "LABOURER",
    name: "A.K.K.SENAVIRATHNA",
    callingName: "SENAVIRATHNA",
    designation: "LABOURER",
    contactNumber: "025-2050032",
    extensionNumber: "",
    officeCategory: "ATTACHED FARMS",
    location: "THIRAPPANE",
    areaCode: "",
    subjectCode: "",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "197826003698",
    displayLabel: "197826003698-RATHNALAL",
    designationTag: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    name: "R.M. RATHNALAL",
    callingName: "RATHNALAL",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    contactNumber: "081-2233445",
    extensionNumber: "105",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "KANDY CENTRAL",
    areaCode: "8100",
    subjectCode: "1",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT", "INVENTORY MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "1989644009",
    displayLabel: "1989644009-WASANTHA PRIYADARSHANI",
    designationTag: "VETERINARY SURGEON",
    name: "WASANTHA PRIYADARSHANI",
    callingName: "WASANTHA",
    designation: "VETERINARY SURGEON",
    contactNumber: "025-2276599",
    extensionNumber: "102",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "THALAWA",
    areaCode: "7148",
    subjectCode: "1",
    technicianCode: "",
    locked: false,
    assignedModules: ["CAPEX BUDGET REQUEST", "OPEX BUDGET CLAIM REQUEST"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "199133404405",
    displayLabel: "199133404405-MANOJ WIMALARATHNA",
    designationTag: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    name: "MANOJ WIMALARATHNA",
    callingName: "MANOJ",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    contactNumber: "081-2388200",
    extensionNumber: "",
    officeCategory: "PROVINCIAL OFFICE",
    location: "KANDY CENTRAL",
    areaCode: "8100",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "6214833070V",
    displayLabel: "6214833070V-CHANDRAN",
    designationTag: "KKS",
    name: "S. CHANDRAN",
    callingName: "CHANDRAN",
    designation: "KKS",
    contactNumber: "081-2388001",
    extensionNumber: "",
    officeCategory: "HEAD OFFICE",
    location: "PERADENIYA",
    areaCode: "8100",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["USER MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "640922690V",
    displayLabel: "640922690V-LAAL",
    designationTag: "DRIVER",
    name: "K.A. LAAL",
    callingName: "LAAL",
    designation: "DRIVER",
    contactNumber: "081-2388044",
    extensionNumber: "",
    officeCategory: "HEAD OFFICE",
    location: "PERADENIYA",
    areaCode: "8100",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "640963972V",
    displayLabel: "640963972V-BATE",
    designationTag: "KKS",
    name: "P. BATE",
    callingName: "BATE",
    designation: "KKS",
    contactNumber: "025-2276111",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "THALAWA",
    areaCode: "7148",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "641640123V",
    displayLabel: "641640123V-AMARASINHE",
    designationTag: "PROVINCIAL DIRECTOR",
    name: "D.M. AMARASINHE",
    callingName: "AMARASINHE",
    designation: "PROVINCIAL DIRECTOR",
    contactNumber: "081-2223344",
    extensionNumber: "101",
    officeCategory: "PROVINCIAL OFFICE",
    location: "KANDY CENTRAL",
    areaCode: "8100",
    subjectCode: "2",
    technicianCode: "",
    locked: false,
    assignedModules: ["ACCOUNT ADMINISTRATION", "USER MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "647492541V",
    displayLabel: "647492541V-RENU",
    designationTag: "MANAGEMENT SERVICE OFFICER",
    name: "K. RENU",
    callingName: "RENU",
    designation: "MANAGEMENT SERVICE OFFICER",
    contactNumber: "081-2388510",
    extensionNumber: "118",
    officeCategory: "HEAD OFFICE",
    location: "PERADENIYA",
    areaCode: "8100",
    subjectCode: "1",
    technicianCode: "",
    locked: false,
    assignedModules: ["EMPLOYEE SALARY REQUEST", "DEPARTMENT SALARY REQUEST"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "650473140V",
    displayLabel: "650473140V-JAYASUNDARA",
    designationTag: "DISPENSARY ASSISTANT",
    name: "J.M. JAYASUNDARA",
    callingName: "JAYASUNDARA",
    designation: "DISPENSARY ASSISTANT",
    contactNumber: "025-2244321",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "KAHATAGASDIGILIYA",
    areaCode: "7149",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["INVENTORY MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "653343744V",
    displayLabel: "653343744V-THENNAKOON",
    designationTag: "WATCHER",
    name: "T.M. THENNAKOON",
    callingName: "THENNAKOON",
    designation: "WATCHER",
    contactNumber: "025-2244900",
    extensionNumber: "",
    officeCategory: "GOVERNMENT FARM",
    location: "KAHATAGASDIGILIYA",
    areaCode: "7149",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "660390901V",
    displayLabel: "660390901V-SUNIL BANDARA",
    designationTag: "CARETAKER",
    name: "SUNIL BANDARA",
    callingName: "SUNIL",
    designation: "CARETAKER",
    contactNumber: "081-2233998",
    extensionNumber: "",
    officeCategory: "GOVERNMENT FARM",
    location: "PERADENIYA",
    areaCode: "8100",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "661151625V",
    displayLabel: "661151625V-HERATH",
    designationTag: "DISPENSARY ASSISTANT",
    name: "H.M. HERATH",
    callingName: "HERATH",
    designation: "DISPENSARY ASSISTANT",
    contactNumber: "025-2276888",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "THALAWA",
    areaCode: "7148",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["INVENTORY MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "661940549V",
    displayLabel: "661940549V-KOTHALAWALA",
    designationTag: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    name: "K. KOTHALAWALA",
    callingName: "KOTHALAWALA",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    contactNumber: "081-2388777",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "KANDY CENTRAL",
    areaCode: "8100",
    subjectCode: "1",
    technicianCode: "",
    locked: false,
    assignedModules: ["FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "662203521V",
    displayLabel: "662203521V-KAPURUBANDA",
    designationTag: "DISPENSARY ASSISTANT",
    name: "R.M. KAPURUBANDA",
    callingName: "KAPURUBANDA",
    designation: "DISPENSARY ASSISTANT",
    contactNumber: "025-2244771",
    extensionNumber: "",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "KAHATAGASDIGILIYA",
    areaCode: "7149",
    subjectCode: "0",
    technicianCode: "",
    locked: false,
    assignedModules: ["INVENTORY MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
  {
    nic: "662960608V",
    displayLabel: "662960608V-BANDUSIRI",
    designationTag: "VETERINARY SURGEON",
    name: "DR. P. BANDUSIRI",
    callingName: "BANDUSIRI",
    designation: "VETERINARY SURGEON",
    contactNumber: "025-2244110",
    extensionNumber: "104",
    officeCategory: "VETERINARY SURGEON OFFICE",
    location: "KAHATAGASDIGILIYA",
    areaCode: "7149",
    subjectCode: "1",
    technicianCode: "",
    locked: false,
    assignedModules: ["CAPEX BUDGET CLAIM REQUEST", "FARM MANAGEMENT"],
    privileges: createDefaultPrivilegeState(),
  },
];

const INITIAL_LOCKED_USERS = [
  {
    id: 1,
    userName: "197302600261",
    name: "A.L.RAJAPAKSHA",
    designation: "DRIVER",
    lockedFrom: "8/15/2024 12:00:00 AM",
    lockedTo: "1/1/2030 12:00:00 AM",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 2,
    userName: "199017300083",
    name: "H.M.D.A.HERATH",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "10/14/2025 12:00:00 AM",
    lockedTo: "",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 3,
    userName: "199017300083",
    name: "H.M.D.A.HERATH",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "10/14/2025 12:00:00 AM",
    lockedTo: "",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 4,
    userName: "199017300083",
    name: "H.M.D.A.HERATH",
    designation: "LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "10/14/2025 12:00:00 AM",
    lockedTo: "",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 5,
    userName: "610720315V",
    name: "A.K.S.WIMALASIRI",
    designation: "SENIOR LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "8/15/2024 12:00:00 AM",
    lockedTo: "1/1/2030 12:00:00 AM",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 6,
    userName: "610720315V",
    name: "A.K.S.WIMALASIRI",
    designation: "SENIOR LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "8/15/2024 12:00:00 AM",
    lockedTo: "1/1/2030 12:00:00 AM",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 7,
    userName: "610720315V",
    name: "A.K.S.WIMALASIRI",
    designation: "SENIOR LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "8/15/2024 12:00:00 AM",
    lockedTo: "1/1/2030 12:00:00 AM",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 8,
    userName: "610720315V",
    name: "A.K.S.WIMALASIRI",
    designation: "SENIOR LIVESTOCK DEVELOPMENT INSTRUCTOR",
    lockedFrom: "8/15/2024 12:00:00 AM",
    lockedTo: "1/1/2030 12:00:00 AM",
    reason: "",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 9,
    userName: "620070840V",
    name: "M.P.K. KUMARA",
    designation: "DEPUTY DIRECTOR",
    lockedFrom: "1/1/2025 12:00:00 AM",
    lockedTo: "",
    reason: "Retired",
    lockedBy: "RAJAPAKSHA",
  },
  {
    id: 10,
    userName: "622641089V",
    name: "R.M.RATHNAYAKA",
    designation: "DRIVER",
    lockedFrom: "8/22/2025 12:00:00 AM",
    lockedTo: "",
    reason: "Retired",
    lockedBy: "RAJAPAKSHA",
  },
];

function PrivilegeAccordion({
  modulesList,
  expandedModule,
  onToggleExpand,
  privilegesMap,
  onUpdateRow,
}) {
  return (
    <div className={styles.accordionList}>
      {modulesList.map((modName) => {
        const isOpen = expandedModule === modName;
        const rows = privilegesMap[modName] || getRowsForModule(modName);

        return (
          <div key={modName} className={styles.accordionItem}>
            <button
              type="button"
              onClick={() => onToggleExpand(modName)}
              className={styles.accordionHeader}
            >
              <span>{modName}</span>
            </button>

            {isOpen && (
              <div className={styles.accordionBody}>
                <div className={styles.privTableWrap}>
                  <table className={styles.privTable}>
                    <thead>
                      <tr>
                        <th>Process Name</th>
                        <th>Office Category</th>
                        <th>Privileged Offices</th>
                        <th>Privilege</th>
                        <th>Granted</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((rowItem, rowIndex) => (
                        <tr key={`${modName}-${rowIndex}`}>
                          <td>{modName}</td>
                          <td>{rowItem.officeCategory}</td>
                          <td className={styles.privOfficeCell}>
                            <SearchableSelect
                              options={PRIVILEGED_OFFICES_OPTIONS}
                              value={rowItem.privilegedOffice}
                              onChange={(val) =>
                                onUpdateRow(
                                  modName,
                                  rowIndex,
                                  "privilegedOffice",
                                  val,
                                )
                              }
                              placeholder="Nothing selected"
                            />
                          </td>
                          <td>{rowItem.privilege}</td>
                          <td>
                            <label className={styles.toggleSwitch}>
                              <input
                                type="checkbox"
                                checked={Boolean(rowItem.granted)}
                                onChange={(e) =>
                                  onUpdateRow(
                                    modName,
                                    rowIndex,
                                    "granted",
                                    e.target.checked,
                                  )
                                }
                              />
                              <span className={styles.toggleSlider}>
                                <span className={styles.toggleText}>
                                  {rowItem.granted ? "ON" : "OFF"}
                                </span>
                              </span>
                            </label>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function UserConfigurationPage() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [selectedNic, setSelectedNic] = useState("");

  // Main form state
  const [name, setName] = useState("");
  const [callingName, setCallingName] = useState("");
  const [designation, setDesignation] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [extensionNumber, setExtensionNumber] = useState("");
  const [officeCategory, setOfficeCategory] = useState("");
  const [location, setLocation] = useState("");
  const [areaCode, setAreaCode] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [technicianCode, setTechnicianCode] = useState("");

  const [assignedModules, setAssignedModules] = useState([]);
  const [privilegesMap, setPrivilegesMap] = useState(() =>
    createDefaultPrivilegeState(),
  );
  const [expandedMainModule, setExpandedMainModule] = useState(null);
  const [statusFeedback, setStatusFeedback] = useState("");

  // Add New Employee Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newNic, setNewNic] = useState("");
  const [newName, setNewName] = useState("");
  const [newCallingName, setNewCallingName] = useState("");
  const [newDesignation, setNewDesignation] = useState("");
  const [newContactNumber, setNewContactNumber] = useState("");
  const [newExtensionNumber, setNewExtensionNumber] = useState("");
  const [newOfficeCategory, setNewOfficeCategory] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newAreaCode, setNewAreaCode] = useState("7148");
  const [newSubjectCode, setNewSubjectCode] = useState("");
  const [newTechnicianCode, setNewTechnicianCode] = useState("");
  const [newPrivilegesMap, setNewPrivilegesMap] = useState(() =>
    createDefaultPrivilegeState(),
  );
  const [expandedModalModule, setExpandedModalModule] = useState(null);

  // Update Employee Details Modal state
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updNic, setUpdNic] = useState("");
  const [updName, setUpdName] = useState("");
  const [updCallingName, setUpdCallingName] = useState("");
  const [updDesignation, setUpdDesignation] = useState("");
  const [updContactNumber, setUpdContactNumber] = useState("");
  const [updExtensionNumber, setUpdExtensionNumber] = useState("");
  const [updOfficeCategory, setUpdOfficeCategory] = useState("");
  const [updLocation, setUpdLocation] = useState("");
  const [updAreaCode, setUpdAreaCode] = useState("");
  const [updSubjectCode, setUpdSubjectCode] = useState("");
  const [updTechnicianCode, setUpdTechnicianCode] = useState("");
  const [updPrivilegesMap, setUpdPrivilegesMap] = useState(() =>
    createDefaultPrivilegeState(),
  );
  const [expandedUpdateModule, setExpandedUpdateModule] = useState(null);

  // Lock Configuration Modal state + Monthly Day Calendar (with optional Month/Decade drill-up & typing)
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);
  const [lockFromDate, setLockFromDate] = useState("");
  const [lockToDate, setLockToDate] = useState("");
  const [lockReason, setLockReason] = useState("");

  const [openLockPicker, setOpenLockPicker] = useState(null); // "from" | "to" | null
  const [lockPickerMode, setLockPickerMode] = useState("day"); // "day" | "month" | "decade"
  const [lockViewYear, setLockViewYear] = useState(2026);
  const [lockViewMonth, setLockViewMonth] = useState(10); // 10 = November
  const [lockDecadeStart, setLockDecadeStart] = useState(2020);
  const [lockDateQuery, setLockDateQuery] = useState("");

  const lockFromRef = useRef(null);
  const lockToRef = useRef(null);

  // Locked Users Table Modal state (UnLock User button)
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);
  const [lockedUsers, setLockedUsers] = useState(INITIAL_LOCKED_USERS);

  useEffect(() => {
    const handleOutsideLockDateClick = (event) => {
      const insideFrom =
        lockFromRef.current && lockFromRef.current.contains(event.target);
      const insideTo =
        lockToRef.current && lockToRef.current.contains(event.target);
      if (!insideFrom && !insideTo) {
        setOpenLockPicker(null);
        setLockDateQuery("");
      }
    };
    document.addEventListener("mousedown", handleOutsideLockDateClick);
    return () =>
      document.removeEventListener("mousedown", handleOutsideLockDateClick);
  }, []);

  const nicOptions = useMemo(
    () =>
      employees.map((emp) => ({
        value: emp.nic,
        label: `${emp.displayLabel} ${emp.designationTag}`,
      })),
    [employees],
  );

  const selectedEmployee = useMemo(
    () => employees.find((e) => e.nic === selectedNic) || null,
    [employees, selectedNic],
  );

  const lockDecadeYears = useMemo(
    () => buildDecadeYears(lockDecadeStart),
    [lockDecadeStart],
  );

  const lockMonthDays = useMemo(
    () => buildMonthDays(lockViewYear, lockViewMonth),
    [lockViewYear, lockViewMonth],
  );

  const handleSelectNic = (nicVal) => {
    setSelectedNic(nicVal);
    setStatusFeedback("");
    setExpandedMainModule(null);

    const emp = employees.find((item) => item.nic === nicVal);
    if (!emp) {
      setName("");
      setCallingName("");
      setDesignation("");
      setContactNumber("");
      setExtensionNumber("");
      setOfficeCategory("");
      setLocation("");
      setAreaCode("");
      setSubjectCode("");
      setTechnicianCode("");
      setAssignedModules([]);
      setPrivilegesMap(createDefaultPrivilegeState());
      return;
    }

    setName(emp.name);
    setCallingName(emp.callingName);
    setDesignation(emp.designation);
    setContactNumber(emp.contactNumber);
    setExtensionNumber(emp.extensionNumber);
    setOfficeCategory(emp.officeCategory);
    setLocation(emp.location);
    setAreaCode(emp.areaCode);
    setSubjectCode(emp.subjectCode);
    setTechnicianCode(emp.technicianCode);
    setAssignedModules(emp.assignedModules || []);
    setPrivilegesMap(emp.privileges || createDefaultPrivilegeState());
  };

  const updatePrivilegeRow = (setterFn, modName, rowIndex, field, value) => {
    setterFn((prev) => {
      const currentRows = prev[modName] || getRowsForModule(modName);
      const updatedRows = currentRows.map((r, idx) =>
        idx === rowIndex ? { ...r, [field]: value } : r,
      );
      return {
        ...prev,
        [modName]: updatedRows,
      };
    });
  };

  const handleMainPrivilegeRowChange = (modName, rowIndex, field, value) => {
    updatePrivilegeRow(setPrivilegesMap, modName, rowIndex, field, value);
  };

  const handleModalPrivilegeRowChange = (modName, rowIndex, field, value) => {
    updatePrivilegeRow(setNewPrivilegesMap, modName, rowIndex, field, value);
  };

  const handleUpdatePrivilegeRowChange = (modName, rowIndex, field, value) => {
    updatePrivilegeRow(setUpdPrivilegesMap, modName, rowIndex, field, value);
  };

  const openAddEmployeeModal = () => {
    setNewNic("");
    setNewName("");
    setNewCallingName("");
    setNewDesignation("");
    setNewContactNumber("");
    setNewExtensionNumber("");
    setNewOfficeCategory("");
    setNewLocation("");
    setNewAreaCode("7148");
    setNewSubjectCode("");
    setNewTechnicianCode("");
    setNewPrivilegesMap(createDefaultPrivilegeState());
    setExpandedModalModule(null);
    setIsAddModalOpen(true);
  };

  const handleCreateNewEmployee = (e) => {
    e.preventDefault();
    if (!newNic.trim() || !newName.trim()) {
      return;
    }

    const activeModules = PRIVILEGE_MODULES.filter((m) =>
      (newPrivilegesMap[m] || []).some((row) => row.granted),
    );

    const shortLabel = (newCallingName || newName).trim().toUpperCase();
    const createdEmployee = {
      nic: newNic.trim(),
      displayLabel: `${newNic.trim()}-${shortLabel}`,
      designationTag: newDesignation || "STAFF",
      name: newName.trim().toUpperCase(),
      callingName: shortLabel,
      designation: newDesignation,
      contactNumber: newContactNumber.trim(),
      extensionNumber: newExtensionNumber.trim(),
      officeCategory: newOfficeCategory,
      location: newLocation,
      areaCode: newAreaCode,
      subjectCode: newSubjectCode,
      technicianCode: newTechnicianCode.trim(),
      locked: false,
      assignedModules:
        activeModules.length > 0 ? activeModules : ["FARM MANAGEMENT"],
      privileges: newPrivilegesMap,
    };

    // TODO (Backend/API): POST createdEmployee to ASP.NET Core / PostgreSQL user configuration endpoint
    setEmployees((prev) => [createdEmployee, ...prev]);
    setIsAddModalOpen(false);
    handleSelectNic(createdEmployee.nic);
    setStatusFeedback(`Added new employee ${createdEmployee.displayLabel}.`);
  };

  const openUpdateDetailsModal = () => {
    if (!selectedEmployee) return;
    setUpdNic(selectedEmployee.nic);
    setUpdName(name);
    setUpdCallingName(callingName);
    setUpdDesignation(designation);
    setUpdContactNumber(contactNumber);
    setUpdExtensionNumber(extensionNumber);
    setUpdOfficeCategory(officeCategory);
    setUpdLocation(location);
    setUpdAreaCode(areaCode);
    setUpdSubjectCode(subjectCode);
    setUpdTechnicianCode(technicianCode);
    setUpdPrivilegesMap(privilegesMap);
    setExpandedUpdateModule(null);
    setIsUpdateModalOpen(true);
  };

  const handleSaveEmployeeUpdate = (e) => {
    e.preventDefault();
    if (!updNic) return;

    const activeModules = PRIVILEGE_MODULES.filter((m) =>
      (updPrivilegesMap[m] || []).some((row) => row.granted),
    );
    const nextModules =
      activeModules.length > 0
        ? activeModules
        : assignedModules.length > 0
          ? assignedModules
          : ["FARM MANAGEMENT"];

    // TODO (Backend/API): PUT updated employee details & privilege grants to ASP.NET Core / PostgreSQL
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.nic === updNic
          ? {
              ...emp,
              displayLabel: `${updNic}-${(updCallingName || updName)
                .trim()
                .toUpperCase()}`,
              designationTag: updDesignation || emp.designationTag,
              name: updName,
              callingName: updCallingName,
              designation: updDesignation,
              contactNumber: updContactNumber,
              extensionNumber: updExtensionNumber,
              officeCategory: updOfficeCategory,
              location: updLocation,
              areaCode: updAreaCode,
              subjectCode: updSubjectCode,
              technicianCode: updTechnicianCode,
              assignedModules: nextModules,
              privileges: updPrivilegesMap,
            }
          : emp,
      ),
    );

    setName(updName);
    setCallingName(updCallingName);
    setDesignation(updDesignation);
    setContactNumber(updContactNumber);
    setExtensionNumber(updExtensionNumber);
    setOfficeCategory(updOfficeCategory);
    setLocation(updLocation);
    setAreaCode(updAreaCode);
    setSubjectCode(updSubjectCode);
    setTechnicianCode(updTechnicianCode);
    setAssignedModules(nextModules);
    setPrivilegesMap(updPrivilegesMap);
    setIsUpdateModalOpen(false);
    setStatusFeedback(`Updated employee details of : ${updNic}.`);
  };

  const handleRemoveUser = () => {
    if (!selectedNic) {
      setStatusFeedback("Please select an employee NIC Number to remove.");
      return;
    }
    const removed = selectedNic;
    // TODO (Backend/API): DELETE user configuration record in ASP.NET Core / PostgreSQL
    setEmployees((prev) => prev.filter((emp) => emp.nic !== removed));
    handleSelectNic("");
    setStatusFeedback(`Removed user ${removed}.`);
  };

  const openLockModal = () => {
    if (!selectedEmployee) return;
    setLockFromDate("");
    setLockToDate("");
    setLockReason("");
    setLockPickerMode("day");
    setLockViewYear(2026);
    setLockViewMonth(10);
    setLockDecadeStart(2020);
    setOpenLockPicker(null);
    setLockDateQuery("");
    setIsLockModalOpen(true);
  };

  const openLockPickerFor = (which) => {
    const val = which === "from" ? lockFromDate : lockToDate;
    const parsed = parseYMD(val);
    const yr = parsed.getFullYear();
    setLockViewYear(yr);
    setLockViewMonth(parsed.getMonth());
    setLockDecadeStart(getDecadeStartForYear(yr));
    setLockPickerMode("day");
    setOpenLockPicker(which);
  };

  const handleLockDateManualChange = (which, rawVal) => {
    if (which === "from") {
      setLockFromDate(rawVal);
    } else {
      setLockToDate(rawVal);
    }
    setLockDateQuery(rawVal);

    const normalized = rawVal.replace(/-/g, "/").trim();
    const parts = normalized.split("/");
    if (parts[0] && parts[0].length === 4 && !Number.isNaN(Number(parts[0]))) {
      const y = Number(parts[0]);
      setLockViewYear(y);
      setLockDecadeStart(getDecadeStartForYear(y));
    }
    if (parts.length >= 2 && parts[1]) {
      const m = Number(parts[1]) - 1;
      if (m >= 0 && m <= 11) {
        setLockViewMonth(m);
      }
    }
  };

  const handleLockHeaderPrev = () => {
    if (lockPickerMode === "day") {
      if (lockViewMonth === 0) {
        setLockViewMonth(11);
        setLockViewYear((y) => y - 1);
      } else {
        setLockViewMonth((m) => m - 1);
      }
    } else if (lockPickerMode === "month") {
      setLockViewYear((y) => y - 1);
    } else {
      setLockDecadeStart((d) => d - 10);
    }
  };

  const handleLockHeaderNext = () => {
    if (lockPickerMode === "day") {
      if (lockViewMonth === 11) {
        setLockViewMonth(0);
        setLockViewYear((y) => y + 1);
      } else {
        setLockViewMonth((m) => m + 1);
      }
    } else if (lockPickerMode === "month") {
      setLockViewYear((y) => y + 1);
    } else {
      setLockDecadeStart((d) => d + 10);
    }
  };

  const handleLockPickDay = (which, dateStr) => {
    if (which === "from") {
      setLockFromDate(dateStr);
    } else {
      setLockToDate(dateStr);
    }
    setOpenLockPicker(null);
    setLockDateQuery("");
  };

  const renderLockDatePopup = (which, activeVal) => {
    if (openLockPicker !== which) return null;

    const titleText =
      lockPickerMode === "day"
        ? `${MONTH_NAMES[lockViewMonth]} ${lockViewYear}`
        : lockPickerMode === "month"
          ? String(lockViewYear)
          : `${lockDecadeStart}-${lockDecadeStart + 9}`;

    return (
      <div className={styles.lockCalendarPopup}>
        <div className={styles.popupHeader}>
          <button
            type="button"
            onClick={handleLockHeaderPrev}
            className={styles.navArrowBtn}
            aria-label="Previous"
          >
            &laquo;
          </button>
          <button
            type="button"
            onClick={() => {
              setLockDecadeStart(getDecadeStartForYear(lockViewYear));
              setLockPickerMode((prev) =>
                prev === "day" ? "month" : prev === "month" ? "decade" : "day",
              );
            }}
            className={styles.headerTitleBtn}
          >
            {titleText}
          </button>
          <button
            type="button"
            onClick={handleLockHeaderNext}
            className={styles.navArrowBtn}
            aria-label="Next"
          >
            &raquo;
          </button>
        </div>

        {lockPickerMode === "day" && (
          <>
            <div className={styles.weekRow}>
              {WEEK_DAYS.map((wd) => (
                <span key={wd} className={styles.weekLabel}>
                  {wd}
                </span>
              ))}
            </div>
            <div className={styles.daysGrid}>
              {lockMonthDays.map((cell) => (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => handleLockPickDay(which, cell.dateStr)}
                  className={`${styles.dayCell} ${
                    cell.muted ? styles.mutedCell : ""
                  } ${cell.dateStr === activeVal ? styles.selectedCell : ""}`}
                >
                  {cell.day}
                </button>
              ))}
            </div>
          </>
        )}

        {lockPickerMode === "month" && (
          <div className={styles.monthGrid}>
            {SHORT_MONTHS.map((mName, idx) => (
              <button
                key={mName}
                type="button"
                onClick={() => {
                  setLockViewMonth(idx);
                  setLockPickerMode("day");
                }}
                className={`${styles.monthCell} ${
                  idx === lockViewMonth ? styles.selectedCell : ""
                }`}
              >
                {mName}
              </button>
            ))}
          </div>
        )}

        {lockPickerMode === "decade" && (
          <div className={styles.decadeGrid}>
            {lockDecadeYears.map((item) => {
              const isSelected = item.year === lockViewYear;
              const matchesSearch =
                lockDateQuery.trim() !== "" &&
                item.label.includes(lockDateQuery.trim());
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setLockViewYear(item.year);
                    setLockPickerMode("month");
                  }}
                  className={`${styles.decadeCell} ${
                    item.muted ? styles.mutedCell : ""
                  } ${isSelected ? styles.selectedCell : ""} ${
                    matchesSearch && !isSelected ? styles.matchedCell : ""
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const handleConfirmLockUser = (e) => {
    e.preventDefault();
    if (!selectedEmployee) return;

    const newLockEntry = {
      id: Date.now(),
      userName: selectedEmployee.nic,
      name: name || selectedEmployee.name,
      designation: designation || selectedEmployee.designation,
      lockedFrom: lockFromDate.trim() || "2026/11/30",
      lockedTo: lockToDate.trim(),
      reason: lockReason.trim(),
      lockedBy: "SANDUN",
    };

    // TODO (Backend/API): POST lock configuration to ASP.NET Core / PostgreSQL
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.nic === selectedEmployee.nic ? { ...emp, locked: true } : emp,
      ),
    );
    setLockedUsers((prev) => [newLockEntry, ...prev]);
    setIsLockModalOpen(false);
    setStatusFeedback(`Locked employee ${selectedEmployee.nic}.`);
  };

  const handleUnlockEntry = (row) => {
    // TODO (Backend/API): DELETE / PATCH lock record in ASP.NET Core / PostgreSQL
    setLockedUsers((prev) => prev.filter((item) => item.id !== row.id));
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.nic === row.userName ? { ...emp, locked: false } : emp,
      ),
    );
    setStatusFeedback(`Unlocked user ${row.userName}.`);
  };

  const handleResetPassword = () => {
    if (!selectedNic) {
      setStatusFeedback("Please select an employee NIC Number first.");
      return;
    }
    // TODO (Backend/API): POST reset password request to ASP.NET Core authentication endpoint
    setStatusFeedback(`Password reset triggered for ${selectedNic}.`);
  };

  const lockedUserColumns = useMemo(
    () => [
      { key: "userName", label: "User Name" },
      { key: "name", label: "Name" },
      { key: "designation", label: "Designation" },
      { key: "lockedFrom", label: "Locked From" },
      { key: "lockedTo", label: "Locked To" },
      { key: "reason", label: "Reason" },
      { key: "lockedBy", label: "Locked By" },
      {
        key: "editAction",
        label: "",
        sortable: false,
        render: (row) => (
          <button
            type="button"
            onClick={() => handleUnlockEntry(row)}
            title="Unlock / edit lock entry"
            aria-label={`Unlock ${row.userName}`}
            className={styles.lockEditIconBtn}
          >
            &#9998;
          </button>
        ),
      },
    ],
    [],
  );

  return (
    <div className={styles.pageStack}>
      {/* Personal Details Card */}
      <div className={styles.sectionCard}>
        <PageHeader title="Personal Details" />

        <div className={styles.fourColGrid}>
          <div className={styles.fieldGroup}>
            <SearchableSelect
              id="userNicSelect"
              label="NIC Number"
              options={nicOptions}
              value={selectedNic}
              onChange={handleSelectNic}
              placeholder="choose one of the following"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="userNameInput" className={styles.label}>
              Name
            </label>
            <input
              id="userNameInput"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`${styles.input} ${styles.grayInput}`}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="userCallingName" className={styles.label}>
              Calling Name
            </label>
            <input
              id="userCallingName"
              type="text"
              placeholder="Calling name"
              value={callingName}
              onChange={(e) => setCallingName(e.target.value)}
              className={`${styles.input} ${styles.grayInput}`}
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="userDesignation"
              label="Designation"
              options={DESIGNATION_OPTIONS}
              value={designation}
              onChange={setDesignation}
              placeholder="Nothing selected"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="userContactNumber" className={styles.label}>
              Contact Number
            </label>
            <input
              id="userContactNumber"
              type="text"
              placeholder="Contact Number"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className={`${styles.input} ${styles.grayInput}`}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="userExtensionNumber" className={styles.label}>
              Extension Number
            </label>
            <input
              id="userExtensionNumber"
              type="text"
              placeholder="Extension Number"
              value={extensionNumber}
              onChange={(e) => setExtensionNumber(e.target.value)}
              className={`${styles.input} ${styles.grayInput}`}
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="userOfficeCategory"
              label="Office Category"
              options={OFFICE_CATEGORY_OPTIONS}
              value={officeCategory}
              onChange={setOfficeCategory}
              placeholder="Nothing selected"
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="userLocation"
              label="Location"
              options={LOCATION_OPTIONS}
              value={location}
              onChange={setLocation}
              placeholder="Nothing selected"
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="userAreaCode"
              label="Area Code"
              options={AREA_CODE_OPTIONS}
              value={areaCode}
              onChange={setAreaCode}
              placeholder="Nothing selected"
            />
          </div>

          <div className={styles.lightSelectWrap}>
            <SearchableSelect
              id="userSubjectCode"
              label="Subject Code"
              options={SUBJECT_CODE_OPTIONS}
              value={subjectCode}
              onChange={setSubjectCode}
              placeholder="Nothing selected"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="userTechnicianCode" className={styles.label}>
              Technician Code
            </label>
            <input
              id="userTechnicianCode"
              type="text"
              placeholder="Technician Code"
              value={technicianCode}
              onChange={(e) => setTechnicianCode(e.target.value)}
              className={`${styles.input} ${styles.grayInput}`}
            />
          </div>
        </div>
      </div>

      {/* Privilege Levels Card */}
      <div className={styles.sectionCard}>
        <PageHeader title="Privilege Levels" />

        {assignedModules.length > 0 && (
          <PrivilegeAccordion
            modulesList={assignedModules}
            expandedModule={expandedMainModule}
            onToggleExpand={(modName) =>
              setExpandedMainModule((prev) =>
                prev === modName ? null : modName,
              )
            }
            privilegesMap={privilegesMap}
            onUpdateRow={handleMainPrivilegeRowChange}
          />
        )}
      </div>

      {/* Action Buttons Bar Card */}
      <div className={styles.actionCard}>
        <div className={styles.actionButtonsRow}>
          <ActionButton
            type="button"
            variant="primary"
            onClick={openAddEmployeeModal}
            className={styles.zeroRadiusBtn}
          >
            Add New
          </ActionButton>

          <ActionButton
            type="button"
            variant="green"
            disabled={!selectedEmployee}
            onClick={openUpdateDetailsModal}
            className={styles.zeroRadiusBtn}
          >
            Update Details
          </ActionButton>

          <ActionButton
            type="button"
            variant="danger"
            disabled={!selectedEmployee}
            onClick={handleRemoveUser}
            className={styles.zeroRadiusBtn}
          >
            Remove User
          </ActionButton>

          <ActionButton
            type="button"
            variant="warning"
            disabled={!selectedEmployee}
            onClick={openLockModal}
            className={styles.zeroRadiusBtn}
          >
            Lock User
          </ActionButton>

          <ActionButton
            type="button"
            variant="teal"
            disabled={!selectedEmployee}
            onClick={handleResetPassword}
            className={styles.zeroRadiusBtn}
          >
            Reset Password
          </ActionButton>

          <ActionButton
            type="button"
            variant="secondary"
            onClick={() => setIsUnlockModalOpen(true)}
            className={styles.zeroRadiusBtn}
          >
            UnLock User
          </ActionButton>
        </div>

        {statusFeedback && (
          <p className={styles.feedbackMessage}>{statusFeedback}</p>
        )}
      </div>

      {/* Add new Employee to system Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add new Employee to system"
        size="xl"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="submit"
              form="addEmployeeForm"
              variant="primary"
              className={styles.zeroRadiusBtn}
            >
              Submit
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsAddModalOpen(false)}
              className={styles.zeroRadiusBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="addEmployeeForm"
          onSubmit={handleCreateNewEmployee}
          className={styles.modalFormBody}
        >
          <div className={styles.modalThreeColGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="newEmpNic" className={styles.label}>
                NIC Number
              </label>
              <input
                id="newEmpNic"
                type="text"
                placeholder="NIC Number"
                value={newNic}
                onChange={(e) => setNewNic(e.target.value)}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="newEmpName" className={styles.label}>
                Name
              </label>
              <input
                id="newEmpName"
                type="text"
                placeholder="Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="newEmpCallingName" className={styles.label}>
                Calling Name
              </label>
              <input
                id="newEmpCallingName"
                type="text"
                placeholder="Calling name"
                value={newCallingName}
                onChange={(e) => setNewCallingName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="newEmpDesignation"
                label="Designation"
                options={DESIGNATION_OPTIONS}
                value={newDesignation}
                onChange={setNewDesignation}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="newEmpContact" className={styles.label}>
                Contact Number
              </label>
              <input
                id="newEmpContact"
                type="text"
                placeholder="Contact Number"
                value={newContactNumber}
                onChange={(e) => setNewContactNumber(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="newEmpExtension" className={styles.label}>
                Extension Number
              </label>
              <input
                id="newEmpExtension"
                type="text"
                placeholder="Extension Number"
                value={newExtensionNumber}
                onChange={(e) => setNewExtensionNumber(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="newEmpOfficeCategory"
                label="Office Category"
                options={OFFICE_CATEGORY_OPTIONS}
                value={newOfficeCategory}
                onChange={setNewOfficeCategory}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="newEmpLocation"
                label="Location"
                options={LOCATION_OPTIONS}
                value={newLocation}
                onChange={setNewLocation}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="newEmpAreaCode"
                label="Area Code"
                options={AREA_CODE_OPTIONS}
                value={newAreaCode}
                onChange={setNewAreaCode}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="newEmpSubjectCode"
                label="Subject Code"
                options={SUBJECT_CODE_OPTIONS}
                value={newSubjectCode}
                onChange={setNewSubjectCode}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.techCodeHalfCol}>
              <label htmlFor="newEmpTechCode" className={styles.label}>
                Technician Code
              </label>
              <input
                id="newEmpTechCode"
                type="text"
                placeholder="Technician Code"
                value={newTechnicianCode}
                onChange={(e) => setNewTechnicianCode(e.target.value)}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.modalPrivilegeBox}>
            <PageHeader title="Privilege" />

            <PrivilegeAccordion
              modulesList={PRIVILEGE_MODULES}
              expandedModule={expandedModalModule}
              onToggleExpand={(modName) =>
                setExpandedModalModule((prev) =>
                  prev === modName ? null : modName,
                )
              }
              privilegesMap={newPrivilegesMap}
              onUpdateRow={handleModalPrivilegeRowChange}
            />
          </div>
        </form>
      </Modal>

      {/* Update Employee details Modal */}
      <Modal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        title={`Update Employee detais of : ${updNic}`}
        size="xl"
        footer={
          <div className={styles.modalFooterActions}>
            <ActionButton
              type="submit"
              form="updateEmployeeForm"
              variant="primary"
              className={styles.zeroRadiusBtn}
            >
              Update
            </ActionButton>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => setIsUpdateModalOpen(false)}
              className={styles.zeroRadiusBtn}
            >
              Close
            </ActionButton>
          </div>
        }
      >
        <form
          id="updateEmployeeForm"
          onSubmit={handleSaveEmployeeUpdate}
          className={styles.modalFormBody}
        >
          <div className={styles.modalThreeColGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="updEmpNic" className={styles.label}>
                NIC Number
              </label>
              <input
                id="updEmpNic"
                type="text"
                value={updNic}
                readOnly
                className={`${styles.input} ${styles.grayInput}`}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="updEmpName" className={styles.label}>
                Name
              </label>
              <input
                id="updEmpName"
                type="text"
                placeholder="Name"
                value={updName}
                onChange={(e) => setUpdName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="updEmpCallingName" className={styles.label}>
                Calling Name
              </label>
              <input
                id="updEmpCallingName"
                type="text"
                placeholder="Calling name"
                value={updCallingName}
                onChange={(e) => setUpdCallingName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="updEmpDesignation"
                label="Designation"
                options={DESIGNATION_OPTIONS}
                value={updDesignation}
                onChange={setUpdDesignation}
                placeholder="Nothing selected"
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="updEmpContact" className={styles.label}>
                Contact Number
              </label>
              <input
                id="updEmpContact"
                type="text"
                placeholder="Contact Number"
                value={updContactNumber}
                onChange={(e) => setUpdContactNumber(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="updEmpExtension" className={styles.label}>
                Extension Number
              </label>
              <input
                id="updEmpExtension"
                type="text"
                placeholder="Extension Number"
                value={updExtensionNumber}
                onChange={(e) => setUpdExtensionNumber(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="updEmpOfficeCategory"
                label="Office Category"
                options={OFFICE_CATEGORY_OPTIONS}
                value={updOfficeCategory}
                onChange={setUpdOfficeCategory}
                placeholder="Nothing selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="updEmpLocation"
                label="Location"
                options={LOCATION_OPTIONS}
                value={updLocation}
                onChange={setUpdLocation}
                placeholder="Nothing selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="updEmpAreaCode"
                label="Area Code"
                options={AREA_CODE_OPTIONS}
                value={updAreaCode}
                onChange={setUpdAreaCode}
                placeholder="Nothing selected"
              />
            </div>

            <div className={styles.lightSelectWrap}>
              <SearchableSelect
                id="updEmpSubjectCode"
                label="Subject Code"
                options={SUBJECT_CODE_OPTIONS}
                value={updSubjectCode}
                onChange={setUpdSubjectCode}
                placeholder="Nothing Selected"
              />
            </div>

            <div className={styles.techCodeHalfCol}>
              <label htmlFor="updEmpTechCode" className={styles.label}>
                Technician Code
              </label>
              <input
                id="updEmpTechCode"
                type="text"
                placeholder="Technician Code"
                value={updTechnicianCode}
                onChange={(e) => setUpdTechnicianCode(e.target.value)}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.modalPrivilegeBox}>
            <PageHeader title="Privilege" />

            <PrivilegeAccordion
              modulesList={PRIVILEGE_MODULES}
              expandedModule={expandedUpdateModule}
              onToggleExpand={(modName) =>
                setExpandedUpdateModule((prev) =>
                  prev === modName ? null : modName,
                )
              }
              privilegesMap={updPrivilegesMap}
              onUpdateRow={handleUpdatePrivilegeRowChange}
            />
          </div>
        </form>
      </Modal>

      {/* Employee Lock Configuration Form Modal */}
      <Modal
        isOpen={isLockModalOpen}
        onClose={() => setIsLockModalOpen(false)}
        title="Employee Lock Configuration"
        size="lg"
        footer={
          <div className={styles.modalFooterActions}>
            <button
              type="submit"
              form="lockEmployeeForm"
              className={styles.outlineLockBtn}
            >
              Lock
            </button>
            <button
              type="button"
              onClick={() => setIsLockModalOpen(false)}
              className={styles.outlineCancelBtn}
            >
              Cancel
            </button>
          </div>
        }
      >
        <form
          id="lockEmployeeForm"
          onSubmit={handleConfirmLockUser}
          className={styles.lockFormCard}
        >
          <div className={styles.lockDatesGrid}>
            <div className={styles.fieldGroup} ref={lockFromRef}>
              <label htmlFor="lockFromDateInput" className={styles.label}>
                From Date
              </label>
              <div className={styles.dateBoxWrap}>
                {renderLockDatePopup("from", lockFromDate)}
                <input
                  id="lockFromDateInput"
                  type="text"
                  placeholder="Start"
                  value={lockFromDate}
                  onFocus={() => openLockPickerFor("from")}
                  onClick={() => {
                    if (openLockPicker !== "from") openLockPickerFor("from");
                  }}
                  onChange={(e) =>
                    handleLockDateManualChange("from", e.target.value)
                  }
                  className={`${styles.input} ${styles.grayInput} ${
                    openLockPicker === "from" ? styles.activeDateInput : ""
                  }`}
                />
              </div>
            </div>

            <div className={styles.fieldGroup} ref={lockToRef}>
              <label htmlFor="lockToDateInput" className={styles.label}>
                To Date
              </label>
              <div className={styles.dateBoxWrap}>
                {renderLockDatePopup("to", lockToDate)}
                <input
                  id="lockToDateInput"
                  type="text"
                  placeholder="End"
                  value={lockToDate}
                  onFocus={() => openLockPickerFor("to")}
                  onClick={() => {
                    if (openLockPicker !== "to") openLockPickerFor("to");
                  }}
                  onChange={(e) =>
                    handleLockDateManualChange("to", e.target.value)
                  }
                  className={`${styles.input} ${styles.grayInput} ${
                    openLockPicker === "to" ? styles.activeDateInput : ""
                  }`}
                />
              </div>
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="lockReasonTextarea" className={styles.label}>
              Reason
            </label>
            <textarea
              id="lockReasonTextarea"
              rows={4}
              value={lockReason}
              onChange={(e) => setLockReason(e.target.value)}
              className={styles.lockReasonTextarea}
            />
          </div>
        </form>
      </Modal>

      {/* Employee Lock Configuration Table Modal (UnLock User) */}
      <Modal
        isOpen={isUnlockModalOpen}
        onClose={() => setIsUnlockModalOpen(false)}
        title="Employee Lock Configuration"
        size="xl"
        footer={
          <div className={styles.modalFooterActions}>
            <button
              type="button"
              onClick={() => setIsUnlockModalOpen(false)}
              className={styles.outlineCancelBtn}
            >
              Cancel
            </button>
          </div>
        }
      >
        <div className={styles.lockTableCard}>
          <DataTable
            columns={lockedUserColumns}
            data={lockedUsers}
            emptyMessage="No locked employees found"
            pageSize={10}
            showExportButtons={true}
            showEntriesDropdown={false}
            alwaysShowControls={true}
            exportFileName="employee-lock-configuration"
            pdfTitle="Department of Animal Production & Health - Employee Lock Configuration"
          />
        </div>
      </Modal>
    </div>
  );
}
