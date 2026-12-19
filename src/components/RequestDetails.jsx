import { Link } from "react-router-dom";

import {
  ArrowLeft,
  FileText,
  ClipboardList,
  UserRound,
  CalendarDays,
  Clock3,
  BadgeCheck,
  CheckCircle2,
  ShieldCheck,
  Info,
  LayoutDashboard,
  CircleHelp,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import RequestStatusTimeline from "./RequestStatusTimeline";

import { resident } from "../data/residentData";
import { documentServices } from "../data/documentData";

import "../styles/RequestDetails.css";

/* Status Information Configuration */

const statusInformation = {
  "Pending Review": {
    icon: Clock3,
    color: "amber",
    title: "Your Request Is Pending Review",
    description:
      "This fictional application represents a document request awaiting review by barangay personnel.",
    nextAction:
      "In an actual barangay system, the resident would wait for an update regarding the application.",
  },

  Approved: {
    icon: BadgeCheck,
    color: "green",
    title: "Your Request Has Been Approved",
    description:
      "This fictional application represents a document request that has successfully passed the review stage.",
    nextAction:
      "In an actual barangay system, the resident may receive instructions regarding document release or collection.",
  },

  Completed: {
    icon: CheckCircle2,
    color: "purple",
    title: "Your Request Is Complete",
    description:
      "This fictional application represents a document request that has reached the final stage of the process.",
    nextAction:
      "No further action is required for this illustrative request.",
  },
};

/* Format Sample Request Date */

function formatDate(date) {
  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function RequestDetails({ request }) {
  const documentInfo = documentServices.find(
    (document) =>
      document.title === request.document
  );

  const currentStatus =
    statusInformation[request.status] || {
      icon: CircleHelp,
      color: "neutral",
      title: "Request Status Unavailable",
      description:
        "Status information is unavailable for this sample request.",
      nextAction:
        "Return to the request history to explore other sample records.",
    };

  const StatusIcon = currentStatus.icon;

  return (
    <div className="request-details-page">

      {/* Back Navigation */}

      <Link
        to="/requests"
        className="request-back-link"
      >
        <ArrowLeft size={18} />
        Back to My Requests
      </Link>

      {/* Page Heading */}

      <div className="request-page-heading">

        <span className="request-page-label">
          REQUEST INFORMATION
        </span>

        <h1>Document Request Details</h1>

        <p>
          View the information and current status
          of your fictional document application.
        </p>

      </div>

      {/* Request Identity Banner */}

      <section className="request-details-banner">

        <div className="request-details-banner-content">

          <div className="request-details-banner-icon">
            <FileText size={34} />
          </div>

          <div>

            <span className="request-details-banner-label">
              SAMPLE DOCUMENT REQUEST
            </span>

            <h2>{request.document}</h2>

            <p>
              Reference Number: {request.id}
            </p>

          </div>

        </div>

        <StatusBadge status={request.status} />

      </section>

      {/* Current Status Information */}

      <section
        className={`request-current-status ${currentStatus.color}`}
      >

        <div className="request-current-status-icon">
          <StatusIcon size={30} />
        </div>

        <div className="request-current-status-content">

          <span>CURRENT APPLICATION STATUS</span>

          <h2>{currentStatus.title}</h2>

          <p>{currentStatus.description}</p>

        </div>

      </section>

      {/* Main Details Layout */}

      <div className="request-details-layout">

        {/* Main Information Column */}

        <div className="request-details-main">

          {/* Resident Information */}

          <section className="request-detail-card">

            <div className="request-detail-card-heading">

              <div className="request-detail-heading-icon">
                <UserRound size={23} />
              </div>

              <div>
                <h2>Resident Information</h2>
                <p>Fictional applicant details</p>
              </div>

            </div>

            <div className="request-detail-fields">

              <div className="request-detail-field">
                <span>Resident ID</span>
                <strong>{resident.id}</strong>
              </div>

              <div className="request-detail-field">
                <span>Full Name</span>
                <strong>{resident.fullName}</strong>
              </div>

              <div className="request-detail-field">
                <span>Email Address</span>
                <strong>{resident.email}</strong>
              </div>

              <div className="request-detail-field">
                <span>Barangay</span>
                <strong>{resident.barangay}</strong>
              </div>

              <div className="request-detail-field full-width">
                <span>Residential Address</span>
                <strong>{resident.address}</strong>
              </div>

            </div>

          </section>

          {/* Application Information */}

          <section className="request-detail-card">

            <div className="request-detail-card-heading">

              <div className="request-detail-heading-icon">
                <ClipboardList size={23} />
              </div>

              <div>
                <h2>Application Information</h2>
                <p>Predefined sample request details</p>
              </div>

            </div>

            <div className="request-detail-fields">

              <div className="request-detail-field">
                <span>Request Reference Number</span>
                <strong>{request.id}</strong>
              </div>

              <div className="request-detail-field">
                <span>Application Status</span>

                <div>
                  <StatusBadge status={request.status} />
                </div>

              </div>

              <div className="request-detail-field full-width">
                <span>Document Type</span>
                <strong>{request.document}</strong>
              </div>

              <div className="request-detail-field">
                <span>Document Category</span>

                <strong>
                  {documentInfo?.category ||
                    "Not specified"}
                </strong>

              </div>

              <div className="request-detail-field">
                <span>Purpose of Request</span>
                <strong>{request.purpose}</strong>
              </div>

              <div className="request-detail-field">
                <span>Date Requested</span>

                <strong className="request-detail-date">
                  <CalendarDays size={16} />
                  {formatDate(request.dateRequested)}
                </strong>

              </div>

              <div className="request-detail-field">
                <span>Sample Processing Time</span>

                <strong>
                  {documentInfo?.processingTime ||
                    "Not specified"}
                </strong>

              </div>

            </div>

            <div className="request-detail-information-note">

              <Info size={18} />

              <p>
                Only the information available in the
                predefined fictional request record
                is displayed.
              </p>

            </div>

          </section>

          {/* Request Status Timeline */}

<RequestStatusTimeline
  status={request.status}
/>

          {/* Document Information */}

          {documentInfo && (

            <section className="request-detail-card">

              <div className="request-detail-card-heading">

                <div className="request-detail-heading-icon">
                  <FileText size={23} />
                </div>

                <div>
                  <h2>About This Document</h2>
                  <p>General sample service information</p>
                </div>

              </div>

              <div className="request-detail-description">

                <h3>{documentInfo.title}</h3>

                <p>{documentInfo.description}</p>

              </div>

              <h3 className="request-detail-requirements-title">
                Sample Requirements
              </h3>

              <ul className="request-detail-requirements">

                {documentInfo.requirements.map(
                  (requirement) => (

                    <li key={requirement}>

                      <CheckCircle2 size={18} />

                      <span>{requirement}</span>

                    </li>

                  )
                )}

              </ul>

              <div className="request-detail-fee-note">

                <span>Illustrative Fee per Copy</span>

                <strong>{documentInfo.fee}</strong>

                <p>
                  General sample service fee only.
                  This is not a payment record.
                </p>

              </div>

            </section>

          )}

        </div>

        {/* Information Sidebar */}

        <aside className="request-details-sidebar">

          {/* Request Summary */}

          <section className="request-detail-summary">

            <div className="request-detail-summary-header">

              <ClipboardList size={23} />

              <div>
                <h2>Request Summary</h2>
                <p>Fictional application overview</p>
              </div>

            </div>

            <div className="request-detail-summary-body">

              <div className="request-detail-summary-identity">

                <div className="request-detail-summary-icon">
                  <FileText size={30} />
                </div>

                <h3>{request.document}</h3>

                <p>{request.id}</p>

                <StatusBadge status={request.status} />

              </div>

              <div className="request-detail-summary-row">
                <span>Applicant</span>
                <strong>{resident.fullName}</strong>
              </div>

              <div className="request-detail-summary-row">
                <span>Purpose</span>
                <strong>{request.purpose}</strong>
              </div>

              <div className="request-detail-summary-row">
                <span>Date Requested</span>

                <strong>
                  {formatDate(request.dateRequested)}
                </strong>

              </div>

              <div className="request-detail-summary-row">
                <span>Record Type</span>
                <strong>Fictional Sample</strong>
              </div>

            </div>

          </section>

          {/* Next Action */}

          <section className="request-detail-card">

            <div className="request-detail-card-heading">

              <div className="request-detail-heading-icon">
                <Info size={23} />
              </div>

              <div>
                <h2>What Happens Next?</h2>
                <p>Illustrative resident guidance</p>
              </div>

            </div>

            <div
              className={`request-next-action ${currentStatus.color}`}
            >

              <StatusIcon size={24} />

              <p>{currentStatus.nextAction}</p>

            </div>

          </section>

          {/* Help Card */}

          <section className="request-detail-help">

            <CircleHelp size={28} />

            <h3>Need Assistance?</h3>

            <p>
              Explore the Help and Support section
              for sample information about barangay
              services.
            </p>

            <Link
              to="/help"
              className="btn-secondary"
            >
              Visit Help Center
            </Link>

          </section>

        </aside>

      </div>

      {/* Navigation Actions */}

      <section className="request-detail-actions">

        <Link
          to="/requests"
          className="btn-primary"
        >
          <ArrowLeft size={18} />
          Back to My Requests
        </Link>

        <Link
          to="/dashboard"
          className="btn-secondary"
        >
          <LayoutDashboard size={18} />
          Return to Dashboard
        </Link>

        <Link
          to="/services"
          className="btn-secondary"
        >
          <FileText size={18} />
          Request Another Document
        </Link>

      </section>

      {/* Prototype Disclaimer */}

      <div className="request-detail-disclaimer">

        <ShieldCheck size={23} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            This request is a predefined fictional
            record. No actual barangay application,
            payment, approval, or document release
            has occurred.
          </p>

        </div>

      </div>

    </div>
  );
}

export default RequestDetails;