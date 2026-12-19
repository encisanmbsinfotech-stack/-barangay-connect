/* ========================================
   BARANGAYCONNECT - SAMPLE ANNOUNCEMENTS
   Fictional data for academic purposes.
======================================== */

export const announcements = [
  {
    id: 1,
    title: "Community Clean-Up Drive",
    category: "Community Event",
    date: "2026-12-15",
    color: "green",
    icon: "leaf",
    description:
      "Join our community in keeping Barangay Malaya clean and environmentally friendly.",
    details:
      "The sample clean-up drive is scheduled for December 22, 2026, from 7:00 AM to 10:00 AM at the Barangay Malaya Community Center.",
  },
  {
    id: 2,
    title: "Barangay Health Program",
    category: "Health Services",
    date: "2026-12-16",
    color: "blue",
    icon: "health",
    description:
      "Residents are invited to participate in our community health and wellness program.",
    details:
      "The sample health program is scheduled for December 23, 2026, from 8:00 AM to 12:00 PM at the Barangay Health Center.",
  },
  {
    id: 3,
    title: "Holiday Office Schedule",
    category: "Public Advisory",
    date: "2026-12-18",
    color: "orange",
    icon: "clock",
    description:
      "Please be guided by the adjusted barangay office schedule during the holiday season.",
    details:
      "For this prototype, the barangay office will be closed on December 25, 2026, and January 1, 2027.",
  },
];

export const barangayOffice = {
  name: "Barangay Malaya",
  office: "Barangay Malaya Community Center",
  address: "Sample Location, Philippines",
  officeDays: "Monday – Friday",
  officeHours: "8:00 AM – 5:00 PM",
  email: "barangay@example.com",
  contactNumber: "Not available in demo",
};

/* ========================================
   SHARED ANNOUNCEMENT UTILITIES
======================================== */

/* Get Announcements by Latest Publication */

export function getLatestAnnouncements(
  limit = announcements.length
) {
  return [...announcements]
    .sort((a, b) =>
      b.date.localeCompare(a.date)
    )
    .slice(0, limit);
}

/* Find Announcement by ID */

export function getAnnouncementById(id) {
  return announcements.find(
    (announcement) =>
      String(announcement.id) === String(id)
  );
}

/* Format Announcement Publication Date */

export function formatAnnouncementDate(
  date,
  monthFormat = "long"
) {
  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-PH", {
    month: monthFormat,
    day: "numeric",
    year: "numeric",
  });
}