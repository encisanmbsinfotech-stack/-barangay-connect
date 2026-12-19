import { useState } from "react";

import {
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  Clock3,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Info,
  AlertCircle,
} from "lucide-react";

import RequestPreview from "../components/RequestPreview";
import RequestHistory from "../components/RequestHistory";
import RequestFilters from "../components/RequestFilters";
import RequestDetails from "../components/RequestDetails";

import { documentRequests } from "../data/residentData";

import {
  DEMO_REQUEST_REFERENCE,
} from "../data/requestDemoData";

import "../styles/MyRequests.css";

/* Sort Fictional Request Records */

const sortedRequests = [...documentRequests].sort(
  (a, b) =>
    b.dateRequested.localeCompare(a.dateRequested)
);

/* Request Statistics */

const requestStatistics = [
  {
    id: 1,
    title: "Total Requests",
    value: documentRequests.length,
    description: "All sample applications",
    icon: ClipboardList,
    color: "blue",
  },
  {
    id: 2,
    title: "Pending Review",
    value: documentRequests.filter(
      (request) => request.status === "Pending Review"
    ).length,
    description: "Awaiting sample review",
    icon: Clock3,
    color: "amber",
  },
  {
    id: 3,
    title: "Approved Requests",
    value: documentRequests.filter(
      (request) => request.status === "Approved"
    ).length,
    description: "Sample approved requests",
    icon: BadgeCheck,
    color: "green",
  },
  {
    id: 4,
    title: "Completed Requests",
    value: documentRequests.filter(
      (request) => request.status === "Completed"
    ).length,
    description: "Sample completed requests",
    icon: CheckCircle2,
    color: "purple",
  },
];

function MyRequests() {
  const location = useLocation();

  const [searchParams] = useSearchParams();

  /* Search and Filter States */

const [searchTerm, setSearchTerm] = useState("");

const [selectedStatus, setSelectedStatus] =
  useState("all");

const [selectedDocument, setSelectedDocument] =
  useState("all");

  const requestedId = searchParams.get("request");

  const requestPreview =
    location.state?.requestPreview;

  const hasValidPreview =
    requestedId === DEMO_REQUEST_REFERENCE &&
    requestPreview?.id === requestedId &&
    requestPreview?.isSimulation === true;

  const selectedRequest = documentRequests.find(
    (request) => request.id === requestedId
  );

  /* Normalize Search Input */

const normalizedSearch =
  searchTerm.trim().toLowerCase();

/* Filter Fictional Request Records */

const filteredRequests = sortedRequests.filter(
  (request) => {

    const matchesSearch =
      request.id
        .toLowerCase()
        .includes(normalizedSearch) ||

      request.document
        .toLowerCase()
        .includes(normalizedSearch) ||

      request.purpose
        .toLowerCase()
        .includes(normalizedSearch);

    const matchesStatus =
      selectedStatus === "all" ||
      request.status === selectedStatus;

    const matchesDocument =
      selectedDocument === "all" ||
      request.document === selectedDocument;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesDocument
    );
  }
);

/* Status Tab Counts */

const statusCounts = {
  pending: documentRequests.filter(
    (request) =>
      request.status === "Pending Review"
  ).length,

  approved: documentRequests.filter(
    (request) =>
      request.status === "Approved"
  ).length,

  completed: documentRequests.filter(
    (request) =>
      request.status === "Completed"
  ).length,
};

/* Reset All Filters */

function resetFilters() {
  setSearchTerm("");
  setSelectedStatus("all");
  setSelectedDocument("all");
}

  /* Simulated Application Outcome */

  if (hasValidPreview) {
    return (
      <div className="my-requests-page">

        <Link
          to="/requests"
          className="request-back-link"
        >
          <ArrowLeft size={18} />
          Back to My Requests
        </Link>

        <div className="request-page-heading">

          <span className="request-page-label">
            REQUEST TRACKING
          </span>

          <h1>Track Your Request</h1>

          <p>
            View the current status of your
            simulated document application.
          </p>

        </div>

        <RequestPreview request={requestPreview} />

        <div className="request-preview-navigation">

          <Link
            to="/dashboard"
            className="btn-secondary"
          >
            <LayoutDashboard size={18} />
            Return to Dashboard
          </Link>

          <Link
            to="/services"
            className="btn-primary"
          >
            <FileText size={18} />
            Request Another Document
          </Link>

          <Link
            to="/requests"
            className="btn-secondary"
          >
            <ClipboardList size={18} />
            View All Requests
          </Link>

        </div>

      </div>
    );
  }

  /* Individual Historical Request Details */

if (selectedRequest) {
  return (
    <RequestDetails request={selectedRequest} />
  );
}

  /* Official Request History Page */

  return (
    <div className="my-requests-page">

      {/* Page Banner */}

      <section className="my-requests-banner">

        <div
          className="my-requests-decoration"
          aria-hidden="true"
        >
          <ClipboardList
            size={220}
            strokeWidth={0.9}
          />
        </div>

        <div className="my-requests-banner-content">

          <span className="my-requests-banner-label">
            <ClipboardList size={15} />
            RESIDENT REQUEST TRACKING
          </span>

          <h1>My Document Requests</h1>

          <p>
            Keep track of your document applications,
            explore request statuses, and view your
            fictional application history in one place.
          </p>

          <Link
            to="/services"
            className="my-requests-new-button"
          >
            <FileText size={18} />
            Request a Document
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* Request Statistics */}

      <section className="my-requests-overview">

        <div className="my-requests-section-heading">

          <h2>Request Overview</h2>

          <p>
            A summary of your sample document applications.
          </p>

        </div>

        <div className="my-requests-stats-grid">

          {requestStatistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.id}
                className={`my-request-stat ${stat.color}`}
              >

                <div className="my-request-stat-top">

                  <div
                    className={`my-request-stat-icon ${stat.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <span className="my-request-sample-badge">
                    Sample
                  </span>

                </div>

                <strong className="my-request-stat-value">
                  {stat.value}
                </strong>

                <h3>{stat.title}</h3>

                <p>{stat.description}</p>

              </article>
            );
          })}

        </div>

      </section>

      {/* Unavailable Request Notice */}

{requestedId && (

  <div
    className="my-requests-selection-notice"
    role="status"
  >

    <AlertCircle size={21} />

    <div>

      <strong>Request Preview Unavailable</strong>

      <p>
        The selected request could not be found,
        or its temporary demonstration preview
        is no longer available. You may explore
        the fictional request history below.
      </p>

    </div>

    <Link
      to="/requests"
      className="my-requests-clear-link"
    >
      Clear Selection
    </Link>

  </div>

)}

      {requestedId && (

        <div
          className="my-requests-selection-notice"
          role="status"
        >

          <AlertCircle size={21} />

          <div>

            <strong>
              {selectedRequest
                ? `Selected Request: ${selectedRequest.id}`
                : "Request Preview Unavailable"}
            </strong>

            <p>
              {selectedRequest
                ? "The individual request details screen will be connected in the next development phase."
                : "This temporary preview is unavailable. You may explore the existing fictional request history below."}
            </p>

          </div>

          <Link
            to="/requests"
            className="my-requests-clear-link"
          >
            Clear Selection
          </Link>

        </div>

      )}

      {/* Request History */}

      <section className="my-requests-history-section">

  <div className="my-requests-section-heading">

    <h2>Application History</h2>

    <p>
      Search, filter, and explore your fictional
      document request records.
    </p>

  </div>

  {/* Search and Filter Controls */}

  <RequestFilters
    searchTerm={searchTerm}
    selectedStatus={selectedStatus}
    selectedDocument={selectedDocument}
    onSearchChange={setSearchTerm}
    onStatusChange={setSelectedStatus}
    onDocumentChange={setSelectedDocument}
    onReset={resetFilters}
    totalCount={documentRequests.length}
    filteredCount={filteredRequests.length}
    statusCounts={statusCounts}
  />

  {/* Filtered Request History */}

  <RequestHistory
    requests={filteredRequests}
    totalCount={documentRequests.length}
    onReset={resetFilters}
  />

</section>

      {/* Request Status Guide */}

      <section className="my-requests-status-guide">

        <div className="my-requests-guide-heading">

          <div className="my-requests-guide-icon">
            <Info size={23} />
          </div>

          <div>

            <h2>Understanding Request Statuses</h2>

            <p>
              Learn what each illustrative request status means.
            </p>

          </div>

        </div>

        <div className="my-requests-guide-grid">

          <article className="my-requests-guide-item">

            <div className="my-requests-guide-status amber">
              <Clock3 size={23} />
            </div>

            <h3>Pending Review</h3>

            <p>
              Represents a sample application awaiting
              review by barangay personnel.
            </p>

          </article>

          <article className="my-requests-guide-item">

            <div className="my-requests-guide-status green">
              <BadgeCheck size={23} />
            </div>

            <h3>Approved</h3>

            <p>
              Represents an application that has been
              approved in the illustrative workflow.
            </p>

          </article>

          <article className="my-requests-guide-item">

            <div className="my-requests-guide-status purple">
              <CheckCircle2 size={23} />
            </div>

            <h3>Completed</h3>

            <p>
              Represents a sample document request
              that has reached its final stage.
            </p>

          </article>

        </div>

      </section>

      {/* Prototype Disclaimer */}

      <div className="my-requests-prototype-notice">

        <Info size={21} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All request records and application statuses
            are fictional. This portal does not process,
            approve, release, or permanently store
            actual barangay document requests.
          </p>

        </div>

      </div>

    </div>
  );
}

export default MyRequests;