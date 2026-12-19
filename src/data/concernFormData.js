/* ========================================
   BARANGAYCONNECT - CONCERN FORM DATA
======================================== */

export const initialConcernForm = {
  categoryId: "",
  title: "",
  location: "",
  description: "",
  additionalInformation: "",
  declaration: false,
};

/* Fictional Sample Applications */

export const sampleConcernForms = {
  "waste-management": {
    title: "Uncollected Community Garbage",
    location: "Sample Street, Zone A",
    description:
      "This fictional concern involves uncollected garbage near a designated community collection area. The sample issue is provided to demonstrate the concern reporting process.",
  },

  streetlights: {
    title: "Non-Functioning Streetlight",
    location: "Sample Avenue, Zone B",
    description:
      "A fictional streetlight along a sample pedestrian pathway is no longer functioning. This report demonstrates how residents may describe streetlight maintenance concerns.",
  },

  "road-maintenance": {
    title: "Damaged Road Surface",
    location: "Sample Road, Zone C",
    description:
      "This fictional report describes a damaged road surface within a sample community area that may require maintenance.",
  },

  "drainage-flooding": {
    title: "Blocked Community Drainage",
    location: "Sample Street, Zone D",
    description:
      "This fictional concern involves debris obstructing a sample drainage canal, resulting in standing water within the demonstration area.",
  },

  "noise-complaints": {
    title: "Recurring Community Noise",
    location: "Sample Residential Area",
    description:
      "This fictional concern describes recurring excessive noise within a sample residential area for academic demonstration purposes.",
  },

  "community-safety": {
    title: "Damaged Public Safety Signage",
    location: "Sample Community Park",
    description:
      "This fictional report concerns damaged public safety signage within a sample community park. No actual emergency is involved.",
  },
};