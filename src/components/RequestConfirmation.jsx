import { Link } from "react-router-dom";

import {
  Check,
  FileText,
  ClipboardList,
  ArrowRight,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import RequestStatusTimeline from "./RequestStatusTimeline";

import { resident } from "../data/residentData";

import {
  createRequestPreview,
} from "../data/requestDemoData";

import "../styles/RequestConfirmation.css";

function RequestConfirmation({
  selectedDocument,
  formData,
  formattedTotalFee,
}) {
  const requestPurpose =
    formData.purpose === "Other"
      ? formData.otherPurpose.trim()
      : formData.purpose;

  /* Prepare Temporary Request Preview */

const requestPreview = createRequestPreview(
  selectedDocument,
  formData,
  formattedTotalFee
);

const referenceNumber = requestPreview.id;

  return (
    <div className="request-confirmation-content">

      {/* Success Banner */}

      <section className="confirmation-success-banner">

        <div className="confirmation-success-icon">
          <Check size={46} strokeWidth={3} />
        </div>

        <span className="confirmation-success-label">
          SIMULATION COMPLETE
        </span>

        <h1>Request Submitted Successfully!</h1>

        <p>
          Thank you, {resident.fullName}! You have
          successfully completed the simulated
          application for {selectedDocument.title}.
        </p>

        <div className="confirmation-reference">

          <span>Sample Request Reference Number</span>

          <strong>{referenceNumber}</strong>

          <StatusBadge status="Pending Review" />

        </div>

        <p className="confirmation-reference-note">
          This reference number is for academic
          demonstration purposes only.
        </p>

      </section>

      {/* Confirmation Information */}

      <div className="confirmation-details-grid">

        {/* Application Summary */}

        <section className="confirmation-card">

          <div className="confirmation-card-heading">

            <div className="confirmation-heading-icon">
              <ClipboardList size={23} />
            </div>

            <div>
              <h2>Application Summary</h2>
              <p>Your completed sample application</p>
            </div>

          </div>

          <div className="confirmation-document">

            <div className="confirmation-document-icon">
              <FileText size={30} />
            </div>

            <div>
              <h3>{selectedDocument.title}</h3>
              <p>{selectedDocument.category}</p>
            </div>

          </div>

          <div className="confirmation-summary-row">
            <span>Request Reference</span>
            <strong>{referenceNumber}</strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Applicant</span>
            <strong>{resident.fullName}</strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Resident ID</span>
            <strong>{resident.id}</strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Purpose</span>
            <strong>{requestPurpose}</strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Number of Copies</span>
            <strong>{formData.copies}</strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Sample Processing Time</span>

            <strong>
              {selectedDocument.processingTime}
            </strong>
          </div>

          <div className="confirmation-summary-row">
            <span>Application Status</span>
            <StatusBadge status="Pending Review" />
          </div>

          <div className="confirmation-fee">

            <span>Estimated Sample Fee</span>

            <strong>{formattedTotalFee}</strong>

            <p>No actual payment required.</p>

          </div>

        </section>

        {/* Request Timeline */}

<RequestStatusTimeline
  status={requestPreview.status}
  title="What Happens Next?"
/>

      </div>

      {/* Navigation Actions */}

      <section className="confirmation-actions">

        <div className="confirmation-actions-heading">

          <h2>Where Would You Like to Go?</h2>

          <p>
            Continue exploring the BarangayConnect
            resident portal.
          </p>

        </div>

        <div className="confirmation-action-buttons">

          <Link
            to={`/requests?request=${referenceNumber}`}
            state={{ requestPreview }}
            className="btn-primary"
          >
            <ClipboardList size={18} />
            Track My Request
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/services"
            className="btn-secondary"
          >
            <FileText size={18} />
            Request Another Document
          </Link>

          <Link
            to="/dashboard"
            className="confirmation-dashboard-button"
          >
            <LayoutDashboard size={18} />
            Return to Dashboard
          </Link>

        </div>

      </section>

      {/* Academic Prototype Notice */}

      <div className="confirmation-demo-notice">

        <ShieldCheck size={23} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            This confirmation represents a simulated
            application outcome. No actual request
            has been transmitted, saved, reviewed,
            or approved by a barangay office.
          </p>

        </div>

      </div>

    </div>
  );
}

export default RequestConfirmation;