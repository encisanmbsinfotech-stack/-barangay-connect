export const faqCategories = [
  "All",
  "General",
  "Document Services",
  "Request Tracking",
  "Community Concerns",
  "Account & Privacy",
];

export const frequentlyAskedQuestions = [
  {
    id: 1,
    category: "General",
    question: "What is BarangayConnect?",
    answer:
      "BarangayConnect is a web-based resident services portal designed to demonstrate how residents may access barangay documents, track requests, view announcements, and report community concerns.",
  },
  {
    id: 2,
    category: "General",
    question: "Is BarangayConnect an official government website?",
    answer:
      "No. BarangayConnect is an academic UI prototype. All resident information, records, fees, and processing statuses are fictional.",
  },
  {
    id: 3,
    category: "Document Services",
    question: "What documents can I request?",
    answer:
      "The prototype provides Barangay Clearance, Certificate of Residency, and Certificate of Indigency application interfaces.",
  },
  {
    id: 4,
    category: "Document Services",
    question: "How do I request a barangay document?",
    answer:
      "Open Document Services, select your preferred document, complete the demonstration form, review your information, and confirm the simulated application.",
  },
  {
    id: 5,
    category: "Document Services",
    question: "Do I need to pay for document requests?",
    answer:
      "No actual payment is required. All displayed document fees are illustrative and intended for academic demonstration only.",
  },
  {
    id: 6,
    category: "Request Tracking",
    question: "How can I track my document request?",
    answer:
      "Open My Requests from the resident sidebar. Select a sample request to view its details and illustrative processing timeline.",
  },
  {
    id: 7,
    category: "Request Tracking",
    question: "What do the document request statuses mean?",
    answer:
      "Pending Review indicates that an application is awaiting assessment. Approved represents illustrative approval, while Completed represents the final document release stage.",
  },
  {
    id: 8,
    category: "Request Tracking",
    question: "Why is my new request not saved in the history?",
    answer:
      "New submissions are temporary UI previews. They are not permanently stored because BarangayConnect does not use a database or backend.",
  },
  {
    id: 9,
    category: "Community Concerns",
    question: "How do I report a community concern?",
    answer:
      "Open Community Concerns, select a category, complete the demonstration form, review your information, and confirm the simulated submission.",
  },
  {
    id: 10,
    category: "Community Concerns",
    question: "What types of concerns can I report?",
    answer:
      "Available demonstration categories include waste management, streetlights, road maintenance, drainage and flooding, noise complaints, and community safety.",
  },
  {
    id: 11,
    category: "Community Concerns",
    question: "Can I report an actual emergency?",
    answer:
      "No. This prototype does not transmit actual reports. For real emergencies, contact the appropriate emergency services or local authorities directly.",
  },
  {
    id: 12,
    category: "Community Concerns",
    question: "What are the community concern statuses?",
    answer:
      "The illustrative concern workflow includes Submitted, Under Review, In Progress, and Resolved. These statuses do not represent actual barangay actions.",
  },
  {
    id: 13,
    category: "Account & Privacy",
    question: "Can I edit my resident profile?",
    answer:
      "No. The resident profile is read-only and displays centralized fictional resident information for academic purposes.",
  },
  {
    id: 14,
    category: "Account & Privacy",
    question: "Is my personal information stored?",
    answer:
      "BarangayConnect does not use a resident database. Please do not enter real personal information into any demonstration form.",
  },
  {
    id: 15,
    category: "Account & Privacy",
    question: "Does the portal use real authentication?",
    answer:
      "No. The login interface demonstrates resident portal access using fictional credentials. It does not provide actual authentication or account security.",
  },
];

export const helpGuides = [
  {
    id: 1,
    title: "Request a Document",
    description:
      "Learn how to complete a simulated barangay document application.",
    icon: "document",
    color: "green",
    path: "/services",
    buttonLabel: "Document Services",
    steps: [
      "Open Document Services.",
      "Select your preferred document.",
      "Complete the demonstration application form.",
      "Review and confirm your application.",
      "View your temporary request confirmation.",
    ],
  },
  {
    id: 2,
    title: "Track Your Request",
    description:
      "Understand how to view document request records and statuses.",
    icon: "tracking",
    color: "blue",
    path: "/requests",
    buttonLabel: "My Requests",
    steps: [
      "Open My Requests.",
      "Search or filter the sample records.",
      "Select View Details.",
      "Review the illustrative status timeline.",
      "Return to your request history.",
    ],
  },
  {
    id: 3,
    title: "Report a Community Concern",
    description:
      "Explore the simulated community concern reporting process.",
    icon: "concern",
    color: "amber",
    path: "/concerns",
    buttonLabel: "Community Concerns",
    steps: [
      "Open Community Concerns.",
      "Choose a concern category.",
      "Complete the fictional concern form.",
      "Review and confirm the submission.",
      "View the temporary concern tracking preview.",
    ],
  },
];