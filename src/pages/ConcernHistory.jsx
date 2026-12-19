import { useState } from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Send,
  Clock3,
  Wrench,
  CheckCircle2,
  Plus,
  Info,
  AlertCircle,
} from "lucide-react";

import ConcernFilters from "../components/ConcernFilters";
import ConcernHistoryTable from "../components/ConcernHistoryTable";
import ConcernDetails from "../components/ConcernDetails";

import {
  communityConcerns,
  getLatestConcerns,
  getConcernById,
} from "../data/concernData";

import "../styles/ConcernHistory.css";

/* Shared Sample Concern Records */

const sortedConcerns = getLatestConcerns();

/* Concern Statistics */

const concernStatistics = [
  {
    id: 1,
    label: "Total Concerns",
    value: communityConcerns.length,
    icon: ClipboardList,
    color: "green",
  },
  {
    id: 2,
    label: "Submitted",
    value: communityConcerns.filter(
      (concern) => concern.status === "Submitted"
    ).length,
    icon: Send,
    color: "blue",
  },
  {
    id: 3,
    label: "Under Review",
    value: communityConcerns.filter(
      (concern) => concern.status === "Under Review"
    ).length,
    icon: Clock3,
    color: "amber",
  },
  {
    id: 4,
    label: "In Progress",
    value: communityConcerns.filter(
      (concern) => concern.status === "In Progress"
    ).length,
    icon: Wrench,
    color: "purple",
  },
  {
    id: 5,
    label: "Resolved",
    value: communityConcerns.filter(
      (concern) => concern.status === "Resolved"
    ).length,
    icon: CheckCircle2,
    color: "green",
  },
];

function ConcernHistory() {
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedStatus, setSelectedStatus] =
    useState("All");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  /* Selected Concern */

  const concernId =
    searchParams.get("concern");

  const selectedConcern =
    getConcernById(concernId);

  /* Search and Filtering */

  const normalizedSearch =
    searchTerm.trim().toLowerCase();

  const filteredConcerns =
    sortedConcerns.filter((concern) => {

      const searchableText = [
        concern.id,
        concern.title,
        concern.category,
        concern.location,
        concern.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableText.includes(normalizedSearch);

      const matchesStatus =
        selectedStatus === "All" ||
        concern.status === selectedStatus;

      const matchesCategory =
        selectedCategory === "All" ||
        concern.categoryId === selectedCategory;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );
    });

  /* Reset Filters */

  function resetFilters() {
    setSearchTerm("");
    setSelectedStatus("All");
    setSelectedCategory("All");
  }

  /* Individual Concern Details */

  if (selectedConcern) {
    return (
      <ConcernDetails
        concern={selectedConcern}
      />
    );
  }

  /* Main Concern History Page */

  return (
    <div className="concern-history-page">

      <Link
        to="/concerns"
        className="concern-submission-back"
      >
        <ArrowLeft size={18} />
        Back to Community Concerns
      </Link>

      {/* Page Banner */}

      <section className="concern-history-banner">

        <div
          className="concern-history-decoration"
          aria-hidden="true"
        >
          <ClipboardList
            size={270}
            strokeWidth={0.7}
          />
        </div>

        <div className="concern-history-banner-content">

          <span className="concern-history-banner-label">
            <ClipboardList size={15} />
            COMMUNITY CONCERN TRACKING
          </span>

          <h1>My Concern History</h1>

          <p>
            Access your fictional community
            concern records, monitor their
            illustrative statuses, and review
            submitted concern information.
          </p>

          <Link
            to="/concerns/submit"
            className="concern-history-submit"
          >
            <Plus size={19} />
            Submit a Concern
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="concern-history-banner-icon">
          <ClipboardList
            size={60}
            strokeWidth={1.5}
          />
        </div>

      </section>

      {/* Invalid Concern Selection */}

      {concernId && !selectedConcern && (

        <div className="concern-history-invalid">

          <AlertCircle size={23} />

          <div>

            <strong>
              Concern Record Not Found
            </strong>

            <p>
              The selected concern is unavailable.
              Please choose one of the fictional
              records below.
            </p>

          </div>

          <Link
            to="/concerns/history"
            className="btn-secondary"
          >
            Clear Selection
          </Link>

        </div>

      )}

      {/* Concern Statistics */}

      <section className="concern-history-statistics">

        <div className="concerns-section-heading">

          <h2>Concern Status Overview</h2>

          <p>
            Summary of all fictional concern records.
          </p>

        </div>

        <div className="concerns-statistics-grid">

          {concernStatistics.map((statistic) => {

            const Icon = statistic.icon;

            return (
              <article
                key={statistic.id}
                className="concerns-stat-card"
              >

                <div
                  className={`concerns-stat-icon ${statistic.color}`}
                >
                  <Icon size={23} />
                </div>

                <strong>{statistic.value}</strong>

                <span>{statistic.label}</span>

              </article>
            );
          })}

        </div>

      </section>

      {/* Search and Filters */}

      <ConcernFilters
        searchTerm={searchTerm}
        selectedStatus={selectedStatus}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchTerm}
        onStatusChange={setSelectedStatus}
        onCategoryChange={setSelectedCategory}
        onReset={resetFilters}
        resultCount={filteredConcerns.length}
        totalCount={communityConcerns.length}
      />

      {/* Concern History Table */}

      <ConcernHistoryTable
        concerns={filteredConcerns}
        onReset={resetFilters}
      />

      {/* Academic Prototype Notice */}

      <div className="concern-history-notice">

        <Info size={22} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All concern records, locations,
            reference numbers, dates, and
            statuses are fictional. No actual
            concern records are retrieved
            from a barangay database.
          </p>

        </div>

      </div>

    </div>
  );
}

export default ConcernHistory;