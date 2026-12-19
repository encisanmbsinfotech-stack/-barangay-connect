
import {
  UserRound,
  FileText,
  ClipboardList,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  Wallet,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";

import { resident } from "../data/residentData";

import "../styles/RequestReview.css";

function RequestReview({
  selectedDocument,
  formData,
  formattedTotalFee,
  onEdit,
  onConfirm,
}) {

  const requestPurpose =
    formData.purpose === "Other"
      ? formData.otherPurpose.trim()
      : formData.purpose;

  return (
    <div className="request-review-layout">

      {/* Main Review Content */}

      <div className="review-main-content">

        {/* Review Notice */}

        <div className="review-introduction">

          <Info size={22} />

          <div>
            <h3>Review Your Application</h3>

            <p>
              Please check all the sample information
              below before confirming your application.
              You may return to the form if you need
              to make changes.
            </p>
          </div>

        </div>

        {/* Resident Information */}

        <section className="review-card">

          <div className="review-card-heading">

            <div className="review-heading-icon">
              <UserRound size={23} />
            </div>

            <div>
              <h2>Resident Information</h2>
              <p>Predefined demo account details</p>
            </div>

          </div>

          <div className="review-information-grid">

            <div className="review-information-item">
              <span>Resident ID</span>
              <strong>{resident.id}</strong>
            </div>

            <div className="review-information-item">
              <span>Full Name</span>
              <strong>{resident.fullName}</strong>
            </div>

            <div className="review-information-item">
              <span>Email Address</span>
              <strong>{resident.email}</strong>
            </div>

            <div className="review-information-item">
              <span>Barangay</span>
              <strong>{resident.barangay}</strong>
            </div>

            <div className="review-information-item full-width">
              <span>Residential Address</span>
              <strong>{resident.address}</strong>
            </div>

          </div>

        </section>

        {/* Document Information */}

        <section className="review-card">

          <div className="review-card-heading">

            <div className="review-heading-icon">
              <ClipboardList size={23} />
            </div>

            <div>
              <h2>Application Details</h2>
              <p>Review your selected document and purpose</p>
            </div>

          </div>

          <div className="review-information-grid">

            <div className="review-information-item full-width">
              <span>Document Type</span>
              <strong>{selectedDocument.title}</strong>
            </div>

            <div className="review-information-item">
              <span>Document Category</span>
              <strong>{selectedDocument.category}</strong>
            </div>

            <div className="review-information-item">
              <span>Purpose of Request</span>
              <strong>{requestPurpose}</strong>
            </div>

            <div className="review-information-item">
              <span>Number of Copies</span>

              <strong>
                {formData.copies}{" "}
                {Number(formData.copies) === 1
                  ? "copy"
                  : "copies"}
              </strong>

            </div>

            <div className="review-information-item">
              <span>Sample Processing Time</span>

              <strong>
                {selectedDocument.processingTime}
              </strong>
            </div>

            <div className="review-information-item full-width">
              <span>Additional Information</span>

              <div className="review-additional-information">
                {formData.additionalInformation.trim() ||
                  "No additional information provided."}
              </div>
            </div>

          </div>

        </section>

        {/* Applicant Declaration */}

        <section className="review-card">

          <div className="review-card-heading">

            <div className="review-heading-icon">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2>Applicant Declaration</h2>
              <p>Academic demonstration acknowledgment</p>
            </div>

          </div>

          <div className="review-declaration-confirmed">

            <CheckCircle2 size={24} />

            <div>

              <strong>Declaration Acknowledged</strong>

              <p>
                You have confirmed that the application
                contains fictional sample information
                and is intended for academic
                demonstration purposes only.
              </p>

            </div>

          </div>

        </section>

        {/* Review Actions */}

        <div className="review-action-bar">

          <button
            type="button"
            className="review-edit-button"
            onClick={onEdit}
          >
            <ArrowLeft size={18} />
            Edit Application
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={onConfirm}
          >
            Confirm Sample Request
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

      {/* Review Summary Sidebar */}

      <aside className="review-summary-column">

        <section className="review-summary-card">

          <div className="review-summary-header">

            <FileText size={24} />

            <div>
              <h2>Application Summary</h2>
              <p>Final sample request overview</p>
            </div>

          </div>

          <div className="review-summary-body">

            <div className="review-document-identity">

              <div className="review-document-icon">
                <FileText size={30} />
              </div>

              <h3>{selectedDocument.title}</h3>

              <p>{selectedDocument.category}</p>

            </div>

            <div className="review-summary-row">
              <span>Purpose</span>
              <strong>{requestPurpose}</strong>
            </div>

            <div className="review-summary-row">
              <span>Number of Copies</span>
              <strong>{formData.copies}</strong>
            </div>

            <div className="review-summary-row">
              <span>Sample Fee per Copy</span>
              <strong>{selectedDocument.fee}</strong>
            </div>

            <div className="review-total-fee">

              <div>
                <span>Estimated Sample Fee</span>
                <strong>{formattedTotalFee}</strong>
              </div>

              <Wallet size={28} />

            </div>

            <div className="review-processing-time">

              <Clock3 size={22} />

              <div>
                <span>Sample Processing Time</span>

                <strong>
                  {selectedDocument.processingTime}
                </strong>
              </div>

            </div>

          </div>

        </section>

        {/* Application Checklist */}

        <section className="review-checklist-card">

          <div className="review-checklist-heading">

            <ClipboardList size={22} />

            <h2>Application Checklist</h2>

          </div>

          <ul>

            <li>
              <CheckCircle2 size={18} />
              Resident information available
            </li>

            <li>
              <CheckCircle2 size={18} />
              Document type selected
            </li>

            <li>
              <CheckCircle2 size={18} />
              Request purpose provided
            </li>

            <li>
              <CheckCircle2 size={18} />
              Number of copies selected
            </li>

            <li>
              <CheckCircle2 size={18} />
              Declaration acknowledged
            </li>

          </ul>

          <div className="review-checklist-footer">

            <CheckCircle2 size={17} />

            Ready for sample confirmation

          </div>

        </section>

        {/* Prototype Notice */}

        <div className="review-demo-disclaimer">

          <ShieldCheck size={23} />

          <div>

            <strong>Demonstration Only</strong>

            <p>
              No actual application, payment, or
              government transaction will be processed.
            </p>

          </div>

        </div>

      </aside>

    </div>
  );
}

export default RequestReview;