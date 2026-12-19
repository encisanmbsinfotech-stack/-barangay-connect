/* ========================================
   BARANGAYCONNECT - COMMUNITY CONCERN DATA
======================================== */

/* Available Concern Categories */

export const concernCategories = [
  {
    id: "waste-management",
    title: "Waste Management",
    description:
      "Report uncollected garbage, improper waste disposal, and community cleanliness concerns.",
    icon: "trash",
    color: "green",
  },
  {
    id: "streetlights",
    title: "Streetlights",
    description:
      "Report damaged, flickering, or non-functioning community streetlights.",
    icon: "light",
    color: "amber",
  },
  {
    id: "road-maintenance",
    title: "Road Maintenance",
    description:
      "Report potholes, damaged roads, and other community road maintenance concerns.",
    icon: "road",
    color: "blue",
  },
  {
    id: "drainage-flooding",
    title: "Drainage & Flooding",
    description:
      "Report clogged drainage systems, standing water, and non-emergency flooding concerns.",
    icon: "water",
    color: "cyan",
  },
  {
    id: "noise-complaints",
    title: "Noise Complaints",
    description:
      "Report excessive noise and recurring community disturbances.",
    icon: "volume",
    color: "purple",
  },
  {
    id: "community-safety",
    title: "Community Safety",
    description:
      "Report non-emergency community safety and public area maintenance concerns.",
    icon: "shield",
    color: "red",
  },
];

/* Fictional Concern Records */

export const communityConcerns = [
  {
    id: "CON-DEMO-006",
    title: "Uncollected Garbage",
    category: "Waste Management",
    categoryId: "waste-management",
    location: "Sample Street, Zone A",
    description:
      "Sample report regarding uncollected garbage near a designated community collection area.",
    dateSubmitted: "2026-12-18",
    status: "Submitted",
  },
  {
    id: "CON-DEMO-005",
    title: "Non-Functioning Streetlight",
    category: "Streetlights",
    categoryId: "streetlights",
    location: "Sample Avenue, Zone B",
    description:
      "A fictional streetlight is no longer functioning along a sample pedestrian pathway.",
    dateSubmitted: "2026-12-16",
    status: "Under Review",
  },
  {
    id: "CON-DEMO-004",
    title: "Blocked Drainage Canal",
    category: "Drainage & Flooding",
    categoryId: "drainage-flooding",
    location: "Sample Road, Zone C",
    description:
      "Sample concern regarding debris obstructing a community drainage canal.",
    dateSubmitted: "2026-12-14",
    status: "In Progress",
  },
  {
    id: "CON-DEMO-003",
    title: "Damaged Road Surface",
    category: "Road Maintenance",
    categoryId: "road-maintenance",
    location: "Sample Street, Zone D",
    description:
      "Fictional report of a damaged road surface requiring maintenance.",
    dateSubmitted: "2026-12-10",
    status: "In Progress",
  },
  {
    id: "CON-DEMO-002",
    title: "Community Noise Disturbance",
    category: "Noise Complaints",
    categoryId: "noise-complaints",
    location: "Sample Residential Area",
    description:
      "Sample report of recurring excessive noise within a fictional residential area.",
    dateSubmitted: "2026-12-05",
    status: "Resolved",
  },
  {
    id: "CON-DEMO-001",
    title: "Damaged Community Signage",
    category: "Community Safety",
    categoryId: "community-safety",
    location: "Sample Community Park",
    description:
      "Fictional concern involving damaged public safety signage.",
    dateSubmitted: "2026-11-28",
    status: "Resolved",
  },
];

/* Shared Concern Utilities */

export function getLatestConcerns(
  limit = communityConcerns.length
) {
  return [...communityConcerns]
    .sort((a, b) =>
      b.dateSubmitted.localeCompare(a.dateSubmitted)
    )
    .slice(0, limit);
}

export function getConcernById(id) {
  return communityConcerns.find(
    (concern) => concern.id === id
  );
}

export function getConcernCategoryById(id) {
  return concernCategories.find(
    (category) => category.id === id
  );
}

export function formatConcernDate(
  date,
  monthFormat = "short"
) {
  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-PH", {
    month: monthFormat,
    day: "numeric",
    year: "numeric",
  });
}