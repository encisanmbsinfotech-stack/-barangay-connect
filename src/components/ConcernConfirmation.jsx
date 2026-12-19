import { Link } from "react-router-dom";

import {
  Check,
  MessageSquare,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
  LayoutDashboard,
  Plus,
} from "lucide-react";

import ConcernStatusBadge from "./ConcernStatusBadge";
import ConcernStatusTimeline from "./ConcernStatusTimeline";

import { resident } from "../data/residentData";

import {
  formatConcernDate,
} from "../data/concernData";

import {
  createConcernPreview,
} from "../data/concernDemoData";

import "../styles/ConcernConfirmation.css";

function ConcernConfirmation({
  selectedCategory,
  formData,
}) {
  const concernPreview = createConcernPreview(
    selectedCategory,
    formData
  );

  return (
    <div className="concern-confirmation-content">

      {/* Success Banner */}

      <section className="concern-success-banner">

        <div
          className="concern-success-decoration"
          aria-hidden="true"
        >
          <MessageSquare
            size={280}
            strokeWidth={0.7}
          />
        </div>

        <div className="concern-success-icon">
          <Check size={46} strokeWidth={3} />
        </div>

        <span className="concern-success-label">
          SIMULATION COMPLETE
        </span>

        <h2>Concern Submitted Successfully!</h2>

        <p>
          Thank you, {resident.fullName}.
          Your fictional community concern
          submission has been completed.
        </p>

        <div className="concern-success-reference">

          <span>Concern Reference Number</span>

          <strong>{concernPreview.id}</strong>

          <ConcernStatusBadge
            status={concernPreview.status}
          />

        </div>

        <div className="concern-success-notice">

          <ShieldCheck size={18} />

          <span>
            Academic simulation only.
            No actual concern has been transmitted.
          </span>

        </div>

      </section>

      {/* Confirmation Details */}

      <div className="concern-confirmation-grid">

        {/* Concern Summary */}

        <section className="concern-confirmation-card">

          <div className="concern-confirmation-card-heading">

            <div className="concern-confirmation-heading-icon">
              <ClipboardList size={24} />
            </div>

            <div>
              <h2>Concern Summary</h2>
              <p>Your simulated submission details</p>
            </div>

          </div>

          <div className="concern-confirmation-fields">

            <div>
              <span>Reference Number</span>
              <strong>{concernPreview.id}</strong>
            </div>

            <div>
              <span>Reported By</span>
              <strong>{resident.fullName}</strong>
            </div>

            <div>
              <span>Resident ID</span>
              <strong>{resident.id}</strong>
            </div>

            <div>
              <span>Concern Category</span>
              <strong>{concernPreview.category}</strong>
            </div>

            <div>
              <span>Concern Title</span>
              <strong>{concernPreview.title}</strong>
            </div>

            <div>
              <span>Concern Location</span>
              <strong>{concernPreview.location}</strong>
            </div>

            <div>
              <span>Sample Submission Date</span>

              <strong>
                {formatConcernDate(
                  concernPreview.dateSubmitted,
                  "long"
                )}
              </strong>
            </div>

            <div>
              <span>Current Status</span>

              <ConcernStatusBadge
                status={concernPreview.status}
              />
            </div>

          </div>

        </section>

        {/* Concern Status Timeline */}

<ConcernStatusTimeline
  status={concernPreview.status}
  title="What Happens Next?"
/>

      </div>

      {/* Confirmation Actions */}

      <section className="concern-confirmation-actions">

        <Link
          to={`/concerns?concern=${concernPreview.id}`}
          state={{ concernPreview }}
          className="btn-primary"
        >
          <ClipboardList size={19} />
          Track My Concern
          <ArrowRight size={17} />
        </Link>

        <Link
          to="/concerns"
          className="btn-secondary"
        >
          <Plus size={19} />
          Report Another Concern
        </Link>

        <Link
          to="/dashboard"
          className="btn-secondary"
        >
          <LayoutDashboard size={19} />
          Return to Dashboard
        </Link>

      </section>

    </div>
  );
}

export default ConcernConfirmation;