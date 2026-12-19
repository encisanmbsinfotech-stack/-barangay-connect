import { Link } from "react-router-dom";

import {
  ArrowLeft,
  MessageSquare,
  ClipboardList,
  UserRound,
  ShieldCheck,
  Info,
  LayoutDashboard,
  Plus,
} from "lucide-react";

import ConcernStatusBadge from "./ConcernStatusBadge";
import ConcernStatusTimeline from "./ConcernStatusTimeline";

import { resident } from "../data/residentData";

import {
  formatConcernDate,
} from "../data/concernData";

import "../styles/ConcernPreview.css";

function ConcernPreview({ concern }) {
  return (
    <div className="concern-preview-page">

      <Link
        to="/concerns"
        className="concern-submission-back"
      >
        <ArrowLeft size={18} />
        Back to Community Concerns
      </Link>

      <div className="concern-submission-heading">

        <span>CONCERN TRACKING</span>

        <h1>Track Your Concern</h1>

        <p>
          View the temporary details of your
          simulated community concern.
        </p>

      </div>

      {/* Concern Banner */}

      <section className="concern-preview-banner">

        <div className="concern-preview-banner-icon">
          <MessageSquare size={38} />
        </div>

        <div className="concern-preview-banner-content">

          <span>{concern.id}</span>

          <h2>{concern.title}</h2>

          <p>{concern.category}</p>

        </div>

        <ConcernStatusBadge status={concern.status} />

      </section>

      {/* Concern Status Notice */}

<div className="concern-preview-status">

  <Info size={23} />

  <div>

    <strong>Concern Submitted</strong>

    <p>
      Your concern submission simulation
      has been completed. In an illustrative
      workflow, the next stage would be
      concern assessment.
    </p>

  </div>

</div>

{/* Concern Status Timeline */}

<div className="concern-preview-timeline">

  <ConcernStatusTimeline
    status={concern.status}
    title="Concern Status Timeline"
  />

</div>

<div className="concern-preview-grid">

  {/* Concern Details */}

        {/* Concern Details */}

        <section className="concern-preview-card">

          <div className="concern-preview-card-heading">
            <ClipboardList size={24} />
            <h2>Concern Information</h2>
          </div>

          <div className="concern-preview-fields">

            <div>
              <span>Reference Number</span>
              <strong>{concern.id}</strong>
            </div>

            <div>
              <span>Category</span>
              <strong>{concern.category}</strong>
            </div>

            <div>
              <span>Concern Title</span>
              <strong>{concern.title}</strong>
            </div>

            <div>
              <span>Concern Location</span>
              <strong>{concern.location}</strong>
            </div>

            <div>
              <span>Concern Description</span>
              <p>{concern.description}</p>
            </div>

            <div>
              <span>Additional Information</span>

              <p>
                {concern.additionalInformation ||
                  "None provided"}
              </p>
            </div>

            <div>
              <span>Sample Submission Date</span>

              <strong>
                {formatConcernDate(
                  concern.dateSubmitted,
                  "long"
                )}
              </strong>
            </div>

            <div>
              <span>Current Status</span>
              <ConcernStatusBadge status={concern.status} />
            </div>

          </div>

        </section>

        {/* Resident Details */}

        <div className="concern-preview-sidebar">

          <section className="concern-preview-card">

            <div className="concern-preview-card-heading">
              <UserRound size={24} />
              <h2>Reported By</h2>
            </div>

            <div className="concern-preview-fields">

              <div>
                <span>Resident Name</span>
                <strong>{resident.fullName}</strong>
              </div>

              <div>
                <span>Resident ID</span>
                <strong>{resident.id}</strong>
              </div>

              <div>
                <span>Registered Address</span>
                <strong>{resident.address}</strong>
              </div>

            </div>

          </section>

          {/* Temporary Preview Notice */}

          <div className="concern-preview-disclaimer">

            <ShieldCheck size={25} />

            <div>

              <strong>Temporary Demonstration Record</strong>

              <p>
                This concern is a temporary UI preview.
                It has not been added to the permanent
                sample concern history or saved in
                any database.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Navigation */}

      <div className="concern-preview-actions">

        <Link
          to="/concerns"
          className="btn-primary"
        >
          <ArrowLeft size={18} />
          Community Concerns
        </Link>

        <Link
          to="/concerns/submit"
          className="btn-secondary"
        >
          <Plus size={18} />
          Submit Another Concern
        </Link>

        <Link
          to="/dashboard"
          className="btn-secondary"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

      </div>

    </div>
  );
}

export default ConcernPreview;