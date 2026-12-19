/* ========================================
   BARANGAYCONNECT - DOCUMENT SERVICES
   Fictional information for UI prototype.
======================================== */

export const documentServices = [
  {
    id: "barangay-clearance",
    title: "Barangay Clearance",
    category: "General Certification",
    icon: "file",
    color: "green",
    description:
      "A document commonly requested for employment, personal transactions, and other general requirements.",
    requirements: [
      "Valid identification",
      "Proof of residency",
      "Purpose of request",
    ],
    purposes: [
      "Employment",
      "Business Requirement",
      "School Requirement",
      "Personal Requirement",
      "Other",
    ],
    processingTime: "1–2 working days",
    fee: "₱50.00",
  },
  {
    id: "certificate-of-residency",
    title: "Certificate of Residency",
    category: "Residency Certification",
    icon: "house",
    color: "blue",
    description:
      "A certificate indicating that an individual resides within the barangay for identification and documentation purposes.",
    requirements: [
      "Valid identification",
      "Proof of current address",
      "Purpose of request",
    ],
    purposes: [
      "Proof of Address",
      "Employment",
      "School Requirement",
      "Government Requirement",
      "Other",
    ],
    processingTime: "1 working day",
    fee: "₱30.00",
  },
  {
    id: "certificate-of-indigency",
    title: "Certificate of Indigency",
    category: "Social Assistance",
    icon: "heart",
    color: "amber",
    description:
      "A certificate commonly used to support applications for financial, educational, medical, and other assistance programs.",
    requirements: [
      "Valid identification",
      "Proof of residency",
      "Supporting information",
    ],
    purposes: [
      "Financial Assistance",
      "Educational Assistance",
      "Medical Assistance",
      "Social Welfare Assistance",
      "Other",
    ],
    processingTime: "1–2 working days",
    fee: "Free",
  },
];