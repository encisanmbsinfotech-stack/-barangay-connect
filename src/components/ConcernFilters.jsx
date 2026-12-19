import {
  Search,
  X,
  Filter,
  RotateCcw,
} from "lucide-react";

import {
  concernCategories,
} from "../data/concernData";

import "../styles/ConcernFilters.css";

const concernStatuses = [
  "Submitted",
  "Under Review",
  "In Progress",
  "Resolved",
];

function ConcernFilters({
  searchTerm,
  selectedStatus,
  selectedCategory,
  onSearchChange,
  onStatusChange,
  onCategoryChange,
  onReset,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedStatus !== "All" ||
    selectedCategory !== "All";

  return (
    <section className="concern-filters">

      {/* Filter Heading */}

      <div className="concern-filters-heading">

        <div className="concern-filters-icon">
          <Filter size={22} />
        </div>

        <div>
          <h2>Search & Filter Concerns</h2>

          <p>
            Find specific fictional concern records.
          </p>
        </div>

      </div>

      {/* Filter Controls */}

      <div className="concern-filter-controls">

        {/* Search */}

        <div className="concern-filter-field">

          <label htmlFor="concern-search">
            Search Concerns
          </label>

          <div className="concern-search-input">

            <Search size={19} />

            <input
              id="concern-search"
              type="search"
              placeholder="Search title, reference, or location..."
              value={searchTerm}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
            />

            {searchTerm && (

              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>

            )}

          </div>

        </div>

        {/* Status Filter */}

        <div className="concern-filter-field">

          <label htmlFor="concern-status-filter">
            Concern Status
          </label>

          <select
            id="concern-status-filter"
            value={selectedStatus}
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
          >

            <option value="All">
              All Statuses
            </option>

            {concernStatuses.map((status) => (

              <option
                key={status}
                value={status}
              >
                {status}
              </option>

            ))}

          </select>

        </div>

        {/* Category Filter */}

        <div className="concern-filter-field">

          <label htmlFor="concern-category-filter">
            Concern Category
          </label>

          <select
            id="concern-category-filter"
            value={selectedCategory}
            onChange={(event) =>
              onCategoryChange(event.target.value)
            }
          >

            <option value="All">
              All Categories
            </option>

            {concernCategories.map((category) => (

              <option
                key={category.id}
                value={category.id}
              >
                {category.title}
              </option>

            ))}

          </select>

        </div>

      </div>

      {/* Filter Results */}

      <div className="concern-filter-footer">

        <p role="status">
          Showing <strong>{resultCount}</strong> of{" "}
          <strong>{totalCount}</strong> concern records
        </p>

        {hasActiveFilters && (

          <button
            type="button"
            className="concern-reset-filters"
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

export default ConcernFilters;