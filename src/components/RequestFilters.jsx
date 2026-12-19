import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  X,
  ClipboardList,
  Clock3,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

import { documentServices } from "../data/documentData";

import "../styles/RequestFilters.css";

function RequestFilters({
  searchTerm,
  selectedStatus,
  selectedDocument,
  onSearchChange,
  onStatusChange,
  onDocumentChange,
  onReset,
  totalCount,
  filteredCount,
  statusCounts,
}) {
  const statusTabs = [
    {
      id: "all",
      label: "All Requests",
      count: totalCount,
      icon: ClipboardList,
      color: "all",
    },
    {
      id: "Pending Review",
      label: "Pending Review",
      count: statusCounts.pending,
      icon: Clock3,
      color: "amber",
    },
    {
      id: "Approved",
      label: "Approved",
      count: statusCounts.approved,
      icon: BadgeCheck,
      color: "green",
    },
    {
      id: "Completed",
      label: "Completed",
      count: statusCounts.completed,
      icon: CheckCircle2,
      color: "purple",
    },
  ];

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedStatus !== "all" ||
    selectedDocument !== "all";

  return (
    <section
      className="request-filters-card"
      aria-label="Search and filter requests"
    >

      {/* Filter Heading */}

      <div className="request-filters-heading">

        <div className="request-filters-title">

          <div className="request-filters-icon">
            <SlidersHorizontal size={23} />
          </div>

          <div>
            <h2>Search and Filter Requests</h2>

            <p>
              Find a specific document application.
            </p>
          </div>

        </div>

        {hasActiveFilters && (
          <span className="request-active-filter-badge">
            Filters Active
          </span>
        )}

      </div>

      {/* Search and Filter Controls */}

      <div className="request-filter-controls">

        {/* Search Input */}

        <div className="request-filter-field search-field">

          <label htmlFor="requestSearch">
            Search Requests
          </label>

          <div className="request-search-input">

            <Search size={19} />

            <input
              id="requestSearch"
              type="search"
              placeholder="Search ID, document, or purpose..."
              value={searchTerm}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
            />

            {searchTerm && (
              <button
                type="button"
                className="request-search-clear"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}

          </div>

        </div>

        {/* Status Filter */}

        <div className="request-filter-field">

          <label htmlFor="requestStatus">
            Request Status
          </label>

          <select
            id="requestStatus"
            value={selectedStatus}
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
          >

            <option value="all">
              All Statuses
            </option>

            <option value="Pending Review">
              Pending Review
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Completed">
              Completed
            </option>

          </select>

        </div>

        {/* Document Filter */}

        <div className="request-filter-field">

          <label htmlFor="requestDocument">
            Document Type
          </label>

          <select
            id="requestDocument"
            value={selectedDocument}
            onChange={(event) =>
              onDocumentChange(event.target.value)
            }
          >

            <option value="all">
              All Documents
            </option>

            {documentServices.map((document) => (

              <option
                key={document.id}
                value={document.title}
              >
                {document.title}
              </option>

            ))}

          </select>

        </div>

        {/* Reset Button */}

        <button
          type="button"
          className="request-reset-filters"
          onClick={onReset}
          disabled={!hasActiveFilters}
        >
          <RotateCcw size={17} />
          Reset Filters
        </button>

      </div>

      {/* Quick Status Filters */}

      <div className="request-quick-status">

        <span className="request-quick-status-label">
          QUICK STATUS FILTER
        </span>

        <div
          className="request-status-tabs"
          role="group"
          aria-label="Quick status filters"
        >

          {statusTabs.map((tab) => {
            const Icon = tab.icon;

            const isActive =
              selectedStatus === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                className={`request-status-tab ${
                  tab.color
                } ${isActive ? "active" : ""}`}
                onClick={() => onStatusChange(tab.id)}
                aria-pressed={isActive}
              >

                <Icon size={17} />

                <span>{tab.label}</span>

                <strong className="request-tab-count">
                  {tab.count}
                </strong>

              </button>
            );
          })}

        </div>

      </div>

      {/* Search Results Summary */}

      <div
        className="request-filter-results"
        role="status"
        aria-live="polite"
      >

        <div className="request-filter-result-text">

          <Search size={16} />

          <span>
            Showing <strong>{filteredCount}</strong> of{" "}
            <strong>{totalCount}</strong> sample requests
          </span>

        </div>

        {hasActiveFilters && (

          <button
            type="button"
            className="request-clear-all"
            onClick={onReset}
          >
            Clear All Filters
          </button>

        )}

      </div>

    </section>
  );
}

export default RequestFilters;