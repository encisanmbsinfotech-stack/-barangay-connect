import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  ClipboardList,
  UserRound,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Info,
  CircleHelp,
  LayoutDashboard,
  FileText,
} from "lucide-react";

import ConcernStatusBadge from "./ConcernStatusBadge";
import ConcernStatusTimeline from "./ConcernStatusTimeline";

import { resident } from "../data/residentData";

import {
  formatConcernDate,
} from "../data/concernData";

import "../styles/ConcernDetails.css";

/* Status-Specific Information */

const concernStatusMessages = {
  Submitted: {
    title: "Awaiting Initial Review",
    description:
      "This fictional concern has been submitted and is awaiting illustrative assessment.",
  },

  "Under Review": {
    title: "Concern Assessment",
    description:
      "The fictional concern is currently being reviewed within the simulated workflow.",
  },

  "In Progress": {
    title: "Concern Being Addressed",
    description:
      "The fictional concern has reached the illustrative action stage.",
  },

  Resolved: {
    title: "Concern Resolution Complete",
    description:
      "The fictional concern has reached its final simulated status.",
  },
};

function ConcernDetails({ concern }) {
  const statusMessage =
    concernStatusMessages[concern.status] || {
      title: "Status Unavailable",
      description:
        "No illustrative status information is available.",
    };

  return (
    <div className="concern-details-page">

      {/* Back Navigation */}

      <Link
        to="/concerns/history"
        className="concern-submission-back"
      >
        <ArrowLeft size={18} />
        Back to Concern History
      </Link>

      {/* Page Heading */}

      <div className="concern-submission-heading">

        <span>COMMUNITY CONCERN RECORD</span>

        <h1>Concern Details</h1>

        <p>
          Review the complete information and
          illustrative status of your community concern.
        </p>

      </div>

      {/* Concern Banner */}

      <section className="concern-details-banner">

        <div className="concern-details-banner-icon">
          <MessageSquare size={36} />
        </div>

        <div className="concern-details-banner-content">

          <span>{concern.id}</span>

          <h2>{concern.title}</h2>

          <p>{concern.category}</p>

        </div>

        <ConcernStatusBadge
          status={concern.status}
        />

      </section>

      {/* Main Layout */}

      <div className="concern-details-layout">

        <div className="concern-details-main">

          {/* Status Timeline */}

          <ConcernStatusTimeline
            status={concern.status}
          />

          {/* Concern Information */}

          <section className="concern-details-card">

            <div className="concern-details-card-heading">

              <div className="concern-details-card-icon">
                <ClipboardList size={23} />
              </div>

              <div>

                <h2>Concern Information</h2>

                <p>
                  Information associated with
                  the fictional concern.
                </p>

              </div>

            </div>

            <div className="concern-details-information">

              <div>
                <span>Reference Number</span>
                <strong>{concern.id}</strong>
              </div>

              <div>
                <span>Concern Category</span>
                <strong>{concern.category}</strong>
              </div>

              <div>
                <span>Concern Location</span>
                <strong>{concern.location}</strong>
              </div>

              <div>
                <span>Date Submitted</span>

                <strong>
                  {formatConcernDate(
                    concern.dateSubmitted,
                    "long"
                  )}
                </strong>
              </div>

              <div className="concern-details-full">

                <span>Concern Title</span>

                <strong>{concern.title}</strong>

              </div>

              <div className="concern-details-full">

                <span>Concern Description</span>

                <p>{concern.description}</p>

              </div>

              <div className="concern-details-full">

                <span>Additional Information</span>

                <p>
                  {concern.additionalInformation ||
                    "No additional information provided."}
                </p>

              </div>

            </div>

          </section>

          {/* Reporter Information */}

          <section className="concern-details-card">

            <div className="concern-details-card-heading">

              <div className="concern-details-card-icon">
                <UserRound size={23} />
              </div>

              <div>

                <h2>Reporter Information</h2>

                <p>
                  Fictional resident account details.
                </p>

              </div>

            </div>

            <div className="concern-details-resident">

              <div className="concern-details-avatar">
                {resident.initials}
              </div>

              <div>

                <h3>{resident.fullName}</h3>

                <p>{resident.accountType}</p>

                <span>DEMO RESIDENT</span>

              </div>

            </div>

            <div className="concern-details-information">

              <div>
                <span>Resident ID</span>
                <strong>{resident.id}</strong>
              </div>

              <div>
                <span>Barangay</span>
                <strong>{resident.barangay}</strong>
              </div>

              <div className="concern-details-full">
                <span>Fictional Address</span>
                <strong>{resident.address}</strong>
              </div>

            </div>

          </section>

        </div>

        {/* Sidebar */}

        <aside className="concern-details-sidebar">

          {/* Current Status */}

          <section className="concern-details-card">

            <div className="concern-details-card-heading">

              <div className="concern-details-card-icon">
                <FileText size={23} />
              </div>

              <div>
                <h2>Concern Overview</h2>
                <p>Current record summary.</p>
              </div>

            </div>

            <div className="concern-details-summary">

              <div>

                <span>Current Status</span>

                <ConcernStatusBadge
                  status={concern.status}
                />

              </div>

              <div>

                <span>Reference Number</span>

                <strong>{concern.id}</strong>

              </div>

              <div>

                <span>
                  <MapPin size={15} />
                  Location
                </span>

                <strong>{concern.location}</strong>

              </div>

              <div>

                <span>
                  <CalendarDays size={15} />
                  Date Submitted
                </span>

                <strong>
                  {formatConcernDate(
                    concern.dateSubmitted
                  )}
                </strong>

              </div>

            </div>

          </section>

          {/* Status Message */}

          <section className="concern-details-status-message">

            <ShieldCheck size={28} />

            <h3>{statusMessage.title}</h3>

            <p>{statusMessage.description}</p>

          </section>

          {/* Help Card */}

          <section className="concern-details-card">

            <div className="concern-details-card-heading">

              <div className="concern-details-card-icon">
                <CircleHelp size={23} />
              </div>

              <div>
                <h2>Need Assistance?</h2>
                <p>Resident help and guidance.</p>
              </div>

            </div>

            <p className="concern-details-help-text">
              Visit the Help & Support section
              for information about community
              concern reporting.
            </p>

            <Link
              to="/help"
              className="btn-secondary concern-details-help-button"
            >
              Help & Support
              <ArrowRight size={17} />
            </Link>

          </section>

        </aside>

      </div>

      {/* Navigation Actions */}

      <div className="concern-details-actions">

        <Link
          to="/concerns/history"
          className="btn-primary"
        >
          <ArrowLeft size={18} />
          Back to Concern History
        </Link>

        <Link
          to="/dashboard"
          className="btn-secondary"
        >
          <LayoutDashboard size={18} />
          Return to Dashboard
        </Link>

      </div>

      {/* Academic Notice */}

      <div className="concern-details-notice">

        <Info size={22} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All concern records, reporter information,
            locations, reference numbers, and statuses
            are fictional. No actual barangay concern
            has been processed through this portal.
          </p>

        </div>

      </div>

    </div>
  );
}

export default ConcernDetails;