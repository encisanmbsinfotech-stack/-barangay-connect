import {
  UserRound,
  MessageSquare,
  ClipboardList,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Info,
  MapPin,
} from "lucide-react";

import { resident } from "../data/residentData";

import "../styles/ConcernReview.css";

function ConcernReview({
  selectedCategory,
  formData,
  onEdit,
  onConfirm,
}) {
  return (
    <div className="concern-review-content">

      {/* Review Reminder */}

      <div className="concern-review-reminder">

        <Info size={23} />

        <div>
          <strong>Review Before Confirming</strong>

          <p>
            Please verify all fictional information
            below before completing the concern
            submission simulation.
          </p>
        </div>

      </div>

      <div className="concern-review-layout">

        {/* Main Review Information */}

        <div className="concern-review-main">

          {/* Resident Information */}

          <section className="concern-review-card">

            <div className="concern-review-card-heading">

              <div className="concern-review-heading-icon">
                <UserRound size={24} />
              </div>

              <div>
                <h2>Resident Information</h2>

                <p>Fictional applicant details</p>
              </div>

            </div>

            <div className="concern-review-field-grid">

              <div className="concern-review-field">
                <span>Full Name</span>
                <strong>{resident.fullName}</strong>
              </div>

              <div className="concern-review-field">
                <span>Resident ID</span>
                <strong>{resident.id}</strong>
              </div>

              <div className="concern-review-field">
                <span>Email Address</span>
                <strong>{resident.email}</strong>
              </div>

              <div className="concern-review-field">
                <span>Registered Address</span>
                <strong>{resident.address}</strong>
              </div>

            </div>

          </section>

          {/* Concern Information */}

          <section className="concern-review-card">

            <div className="concern-review-card-heading">

              <div className="concern-review-heading-icon">
                <MessageSquare size={24} />
              </div>

              <div>
                <h2>Concern Information</h2>

                <p>Review your prepared concern report</p>
              </div>

            </div>

            <div className="concern-review-field-grid">

              <div className="concern-review-field">
                <span>Concern Category</span>
                <strong>{selectedCategory.title}</strong>
              </div>

              <div className="concern-review-field">
                <span>Concern Title</span>
                <strong>{formData.title.trim()}</strong>
              </div>

              <div className="concern-review-field concern-review-full">

                <span>Concern Location</span>

                <strong className="concern-review-location">
                  <MapPin size={17} />
                  {formData.location.trim()}
                </strong>

              </div>

              <div className="concern-review-field concern-review-full">

                <span>Concern Description</span>

                <p>{formData.description.trim()}</p>

              </div>

              <div className="concern-review-field concern-review-full">

                <span>Additional Information</span>

                <p>
                  {formData.additionalInformation.trim() ||
                    "None provided"}
                </p>

              </div>

            </div>

          </section>

          {/* Declaration */}

          <section className="concern-review-card">

            <div className="concern-review-card-heading">

              <div className="concern-review-heading-icon">
                <ShieldCheck size={24} />
              </div>

              <div>
                <h2>Academic Declaration</h2>

                <p>Confirmed demonstration agreement</p>
              </div>

            </div>

            <div className="concern-review-declaration">

              <CheckCircle2 size={23} />

              <div>

                <strong>Declaration Confirmed</strong>

                <p>
                  The resident has confirmed that all
                  provided information is fictional
                  and intended solely for academic
                  demonstration purposes.
                </p>

              </div>

            </div>

          </section>

          {/* Review Actions */}

          <div className="concern-review-actions">

            <button
              type="button"
              className="btn-secondary"
              onClick={onEdit}
            >
              <ArrowLeft size={18} />
              Edit Concern Details
            </button>

            <button
              type="button"
              className="btn-primary"
              onClick={onConfirm}
            >
              Confirm Simulated Submission
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        {/* Review Sidebar */}

        <aside className="concern-review-sidebar">

          <section className="concern-review-summary">

            <div className="concern-review-summary-header">

              <ClipboardList size={26} />

              <div>
                <h2>Submission Summary</h2>
                <p>Final concern review</p>
              </div>

            </div>

            <div className="concern-review-summary-body">

              <div>
                <span>Applicant</span>
                <strong>{resident.fullName}</strong>
              </div>

              <div>
                <span>Category</span>
                <strong>{selectedCategory.title}</strong>
              </div>

              <div>
                <span>Concern Title</span>
                <strong>{formData.title.trim()}</strong>
              </div>

              <div>
                <span>Report Type</span>
                <strong>Fictional Sample</strong>
              </div>

              <div>
                <span>Submission Method</span>
                <strong>UI Simulation</strong>
              </div>

              <div>
                <span>Current Stage</span>
                <strong>Final Review</strong>
              </div>

            </div>

          </section>

          {/* Review Checklist */}

          <section className="concern-review-card">

            <div className="concern-review-card-heading">

              <div className="concern-review-heading-icon">
                <CheckCircle2 size={24} />
              </div>

              <div>
                <h2>Review Checklist</h2>
                <p>Required information completed</p>
              </div>

            </div>

            <ul className="concern-review-checklist">

              <li>
                <CheckCircle2 size={18} />
                Concern category selected
              </li>

              <li>
                <CheckCircle2 size={18} />
                Concern title provided
              </li>

              <li>
                <CheckCircle2 size={18} />
                Fictional location provided
              </li>

              <li>
                <CheckCircle2 size={18} />
                Concern description completed
              </li>

              <li>
                <CheckCircle2 size={18} />
                Academic declaration confirmed
              </li>

            </ul>

          </section>

          {/* Prototype Reminder */}

          <div className="concern-review-prototype">

            <ShieldCheck size={25} />

            <div>

              <strong>Safe Academic Simulation</strong>

              <p>
                Confirming this concern only displays
                a simulated submission outcome.
                No report will be sent to a barangay
                office or stored in a database.
              </p>

            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default ConcernReview;