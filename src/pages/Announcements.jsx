import { useState } from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  Megaphone,
  CalendarDays,
  Leaf,
  HeartPulse,
  Clock,
  Info,
  AlertCircle,
  Landmark,
  CircleHelp,
  ArrowRight,
  SearchX,
  RotateCcw,
} from "lucide-react";

import AnnouncementCard from "../components/AnnouncementCard";
import FeaturedAnnouncement from "../components/FeaturedAnnouncement";
import AnnouncementFilters from "../components/AnnouncementFilters";
import AnnouncementDetails from "../components/AnnouncementDetails";

import {
  announcements,
  barangayOffice,
  getLatestAnnouncements,
  getAnnouncementById,
} from "../data/announcementData";

import "../styles/AnnouncementsPage.css";

/* Sort Announcements - Newest First */

const sortedAnnouncements =
  getLatestAnnouncements();

/* Select Featured Public Advisory */

const featuredAnnouncement =
  sortedAnnouncements.find(
    (announcement) =>
      announcement.category === "Public Advisory"
  ) || sortedAnnouncements[0];

/* Announcement Category Overview */

const announcementCategories = [
  {
    id: 1,
    title: "Community Events",
    category: "Community Event",
    description: "Activities and community programs",
    icon: Leaf,
    color: "green",
  },
  {
    id: 2,
    title: "Health Services",
    category: "Health Services",
    description: "Health and wellness updates",
    icon: HeartPulse,
    color: "blue",
  },
  {
    id: 3,
    title: "Public Advisories",
    category: "Public Advisory",
    description: "Important community notices",
    icon: Clock,
    color: "amber",
  },
];

function Announcements() {
  const [searchParams] = useSearchParams();

  /* Announcement Search and Filter States */

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const announcementId =
    searchParams.get("announcement");

  const selectedAnnouncement =
  getAnnouncementById(announcementId);

    /* Normalize Search Keyword */

const normalizedSearch =
  searchTerm.trim().toLowerCase();

/* Filter Announcements */

const filteredAnnouncements =
  sortedAnnouncements.filter((announcement) => {

    const searchableText = [
      announcement.title,
      announcement.category,
      announcement.description,
      announcement.details,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      searchableText.includes(normalizedSearch);

    const matchesCategory =
      selectedCategory === "All" ||
      announcement.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

/* Reset Announcement Filters */

function resetFilters() {
  setSearchTerm("");
  setSelectedCategory("All");
}

/* Individual Announcement Details */

if (selectedAnnouncement) {
  return (
    <AnnouncementDetails
      announcement={selectedAnnouncement}
    />
  );
}

  return (
    <div className="resident-announcements-page">

      {/* Page Banner */}

      <section className="resident-announcements-banner">

        <div
          className="resident-announcements-decoration"
          aria-hidden="true"
        >
          <Megaphone
            size={240}
            strokeWidth={0.8}
          />
        </div>

        <div className="resident-announcements-banner-content">

          <span className="resident-announcements-banner-label">
            <Megaphone size={15} />
            COMMUNITY INFORMATION CENTER
          </span>

          <h1>Barangay Announcements</h1>

          <p>
            Stay informed about community events,
            health programs, public advisories,
            and important updates from Barangay Malaya.
          </p>

          <div className="resident-announcements-banner-meta">

            <span>
              <Landmark size={17} />
              {barangayOffice.name}
            </span>

            <span>
              <CalendarDays size={17} />
              {announcements.length} Sample Announcements
            </span>

          </div>

        </div>

      </section>

      {/* Featured Advisory */}

      <FeaturedAnnouncement
        announcement={featuredAnnouncement}
      />

      {/* Announcement Category Overview */}

      <section className="announcement-category-section">

        <div className="announcement-page-section-heading">

          <h2>Community Information Overview</h2>

          <p>
            Explore the different types of community updates.
          </p>

        </div>

        <div className="announcement-category-grid">

          {announcementCategories.map((category) => {
            const Icon = category.icon;

            const categoryCount =
              announcements.filter(
                (announcement) =>
                  announcement.category === category.category
              ).length;

            return (
              <article
                key={category.id}
                className={`announcement-category-card ${category.color}`}
              >

                <div
                  className={`announcement-category-icon ${category.color}`}
                >
                  <Icon size={25} />
                </div>

                <div className="announcement-category-content">

                  <span>
                    {categoryCount} Sample{" "}
                    {categoryCount === 1
                      ? "Announcement"
                      : "Announcements"}
                  </span>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* Unavailable Announcement Notice */}

{announcementId && (

  <div
    className="announcement-selection-notice"
    role="status"
  >

    <AlertCircle size={21} />

    <div>

      <strong>Announcement Not Found</strong>

      <p>
        The selected announcement is unavailable.
        You may explore the available fictional
        community announcements below.
      </p>

    </div>

    <Link
      to="/announcements"
      className="announcement-clear-selection"
    >
      Clear Selection
    </Link>

  </div>

)}

      {/* Latest Announcements */}

<section className="latest-announcements-section">

  <div className="announcement-page-section-heading">

    <h2>Latest Announcements</h2>

    <p>
      Browse the latest fictional community news
      and public information.
    </p>

  </div>

  {/* Announcement Search and Filters */}

  <AnnouncementFilters
    searchTerm={searchTerm}
    selectedCategory={selectedCategory}
    onSearchChange={setSearchTerm}
    onCategoryChange={setSelectedCategory}
    onReset={resetFilters}
    resultCount={filteredAnnouncements.length}
    totalCount={announcements.length}
  />

  {/* Filtered Announcement Results */}

  {filteredAnnouncements.length > 0 ? (

    <div className="resident-announcement-grid">

      {filteredAnnouncements.map((announcement) => (

        <AnnouncementCard
          key={announcement.id}
          announcement={announcement}
        />

      ))}

    </div>

  ) : (

    /* Empty Search Results */

    <div className="announcement-empty-state">

      <div className="announcement-empty-icon">
        <SearchX size={38} />
      </div>

      <h3>No Announcements Found</h3>

      <p>
        We couldn't find any announcements
        matching your current search and filters.
        Try another keyword or select a different
        category.
      </p>

      <button
        type="button"
        className="btn-primary"
        onClick={resetFilters}
      >
        <RotateCcw size={17} />
        Reset Filters
      </button>

    </div>

  )}

</section>

      {/* Community Information Help */}

      <section className="announcement-community-help">

        <div className="announcement-community-help-icon">
          <CircleHelp size={29} />
        </div>

        <div className="announcement-community-help-content">

          <h2>Need More Information?</h2>

          <p>
            Visit the Help and Support section to explore
            sample barangay office information, office
            hours, and resident service guidance.
          </p>

        </div>

        <Link
          to="/help"
          className="btn-secondary"
        >
          Visit Help Center
          <ArrowRight size={17} />
        </Link>

      </section>

      {/* Academic Prototype Notice */}

      <div className="announcement-prototype-notice">

        <Info size={21} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All announcements, schedules, community
            programs, and advisories displayed on this
            page are fictional and intended for academic
            demonstration purposes only. They are not
            official public announcements.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Announcements;