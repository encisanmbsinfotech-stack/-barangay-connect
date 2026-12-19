import {
  FileText,
  ClipboardList,
  UserRound,
  Info,
  Wallet,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import RequestStatusTimeline from "./RequestStatusTimeline";

import { resident } from "../data/residentData";

import "../styles/RequestPreview.css";

function RequestPreview({ request }) {
  return (
    <section className="request-preview-card">

      {/* Preview Header */}

      <div className="request-preview-header">

        <div className="request-preview-header-content">

          <div className="request-preview-header-icon">
            <ClipboardList size={26} />
          </div>

          <div>
            <span>SIMULATED REQUEST DETAILS</span>
            <h2>{request.id}</h2>
          </div>

        </div>

        <StatusBadge status={request.status} />

      </div>

      {/* Document Information */}

      <div className="request-preview-body">

        <div className="request-preview-document">

          <div className="request-preview-document-icon">
            <FileText size={32} />
          </div>

          <div>
            <h3>{request.document}</h3>
            <p>{request.category}</p>
          </div>

        </div>

        {/* Request Information */}

        <div className="request-preview-section-heading">
          <UserRound size={20} />
          <h3>Applicant Information</h3>
        </div>

        <div className="request-preview-grid">

          <div className="request-preview-field">
            <span>Resident Name</span>
            <strong>{resident.fullName}</strong>
          </div>

          <div className="request-preview-field">
            <span>Resident ID</span>
            <strong>{resident.id}</strong>
          </div>

        </div>

        <div className="request-preview-section-heading">
          <ClipboardList size={20} />
          <h3>Application Information</h3>
        </div>

        <div className="request-preview-grid">

          <div className="request-preview-field">
            <span>Document Type</span>
            <strong>{request.document}</strong>
          </div>

          <div className="request-preview-field">
            <span>Purpose</span>
            <strong>{request.purpose}</strong>
          </div>

          <div className="request-preview-field">
            <span>Number of Copies</span>
            <strong>{request.copies}</strong>
          </div>

          <div className="request-preview-field">
            <span>Sample Date Requested</span>
            <strong>
              {new Date(
                `${request.dateRequested}T00:00:00`
              ).toLocaleDateString("en-PH", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </strong>
          </div>

          <div className="request-preview-field">
            <span>Sample Processing Time</span>
            <strong>{request.processingTime}</strong>
          </div>

          <div className="request-preview-field">
            <span>Application Status</span>

            <div>
              <StatusBadge status={request.status} />
            </div>
          </div>

          <div className="request-preview-field full-width">

            <span>Additional Information</span>

            <strong>
              {request.additionalInformation ||
                "No additional information provided."}
            </strong>

          </div>

        </div>

        {/* Sample Fee */}

        <div className="request-preview-fee">

          <Wallet size={28} />

          <div>
            <span>Estimated Sample Fee</span>
            <strong>{request.estimatedFee}</strong>
            <p>No actual payment required.</p>
          </div>

        </div>

        {/* Current Request Progress */}

<div className="request-preview-timeline-wrapper">

  <RequestStatusTimeline
    status={request.status}
    title="Current Request Progress"
  />

</div>

        {/* Prototype Disclaimer */}

        <div className="request-preview-notice">

          <Info size={21} />

          <div>

            <strong>Temporary Demonstration Preview</strong>

            <p>
              This information is displayed only to
              demonstrate the application flow.
              No actual request record has been created,
              stored, or transmitted.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default RequestPreview;