import {
  Search,
  X,
  LayoutGrid,
  Leaf,
  HeartPulse,
  Megaphone,
  RotateCcw,
} from "lucide-react";

import "../styles/AnnouncementFilters.css";

/* Announcement Filter Categories */

const filterCategories = [
  {
    value: "All",
    label: "All Announcements",
    icon: LayoutGrid,
  },
  {
    value: "Community Event",
    label: "Community Events",
    icon: Leaf,
  },
  {
    value: "Health Services",
    label: "Health Services",
    icon: HeartPulse,
  },
  {
    value: "Public Advisory",
    label: "Public Advisories",
    icon: Megaphone,
  },
];

function AnnouncementFilters({
  searchTerm,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onReset,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters =
    searchTerm !== "" ||
    selectedCategory !== "All";

  return (
    <section
      className="announcement-filter-panel"
      aria-label="Announcement search and filters"
    >

      {/* Filter Heading */}

      <div className="announcement-filter-heading">

        <div className="announcement-filter-heading-icon">
          <Search size={23} />
        </div>

        <div>
          <h2>Find Community Announcements</h2>

          <p>
            Search and filter community information
            based on your needs.
          </p>
        </div>

      </div>

      {/* Search Input */}

      <div className="announcement-search-field">

        <label htmlFor="announcement-search">
          Search Announcements
        </label>

        <div className="announcement-search-wrapper">

          <Search
            size={20}
            className="announcement-search-icon"
          />

          <input
            id="announcement-search"
            type="search"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
          />

          {searchTerm !== "" && (

            <button
              type="button"
              className="announcement-search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear announcement search"
            >
              <X size={19} />
            </button>

          )}

        </div>

      </div>

      {/* Category Filters */}

      <div className="announcement-category-filter">

        <span className="announcement-filter-label">
          Filter by Category
        </span>

        <div
          className="announcement-filter-buttons"
          role="group"
          aria-label="Announcement categories"
        >

          {filterCategories.map((category) => {
            const Icon = category.icon;

            const isActive =
              selectedCategory === category.value;

            return (
              <button
                key={category.value}
                type="button"
                className={`announcement-filter-button ${
                  isActive ? "active" : ""
                }`}
                onClick={() =>
                  onCategoryChange(category.value)
                }
                aria-pressed={isActive}
              >

                <Icon size={17} />

                <span>{category.label}</span>

              </button>
            );
          })}

        </div>

      </div>

      {/* Filter Results */}

      <div className="announcement-filter-footer">

        <p
          className="announcement-result-count"
          role="status"
        >
          Showing <strong>{resultCount}</strong> of{" "}
          <strong>{totalCount}</strong> announcements
        </p>

        {hasActiveFilters && (

          <button
            type="button"
            className="announcement-reset-button"
            onClick={onReset}
          >
            <RotateCcw size={16} />
            Reset Filters
          </button>

        )}

      </div>

    </section>
  );
}

export default AnnouncementFilters;