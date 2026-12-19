import { Link } from "react-router-dom";
import {
  FileText,
  House,
  HandHeart,
  ArrowRight,
  Clock3,
  Wallet,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Info,
  CircleHelp,
  FilePenLine,
} from "lucide-react";

import { documentServices } from "../data/documentData";

import "../styles/DocumentServices.css";

/* Document Icon Mapping */

const documentIcons = {
  file: FileText,
  house: House,
  heart: HandHeart,
};

function DocumentServices() {
  return (
    <div className="document-services-page">

      {/* Page Introduction */}

      <section className="document-page-banner">

        <div
          className="document-banner-decoration"
          aria-hidden="true"
        >
          <FileText size={210} strokeWidth={0.9} />
        </div>

        <div className="document-banner-content">

          <span className="document-banner-label">
            <FileText size={15} />
            RESIDENT DOCUMENT SERVICES
          </span>

          <h1>Request Barangay Documents</h1>

          <p>
            Conveniently access essential barangay
            documents. Choose the document you need
            and explore the simulated request process.
          </p>

          <div className="document-banner-features">

            <span>
              <CheckCircle2 size={16} />
              Easy Application
            </span>

            <span>
              <ClipboardList size={16} />
              Request Tracking
            </span>

            <span>
              <ShieldCheck size={16} />
              Demo Environment
            </span>

          </div>

        </div>

      </section>

      {/* Available Document Services */}

      <section className="available-documents">

        <div className="documents-section-heading">

          <div>
            <h2>Available Documents</h2>

            <p>
              Select a document to begin your application.
            </p>
          </div>

          <span className="documents-available-count">
            {documentServices.length} Services Available
          </span>

        </div>

        <div className="document-services-grid">

          {documentServices.map((document) => {
            const Icon =
              documentIcons[document.icon] || FileText;

            return (
              <article
                key={document.id}
                className={`document-service-card ${document.color}`}
              >

                {/* Document Identity */}

                <div className="document-card-top">

                  <div
                    className={`document-service-icon ${document.color}`}
                  >
                    <Icon size={30} />
                  </div>

                  <span
                    className={`document-category ${document.color}`}
                  >
                    {document.category}
                  </span>

                </div>

                <h3>{document.title}</h3>

                <p className="document-description">
                  {document.description}
                </p>

                {/* Sample Requirements */}

                <div className="document-requirements">

                  <h4>
                    <ClipboardList size={17} />
                    Sample Requirements
                  </h4>

                  <ul>

                    {document.requirements.map(
                      (requirement) => (
                        <li key={requirement}>
                          <CheckCircle2 size={15} />
                          <span>{requirement}</span>
                        </li>
                      )
                    )}

                  </ul>

                </div>

                {/* Processing Information */}

                <div className="document-service-meta">

                  <div className="document-meta-item">

                    <Clock3 size={19} />

                    <div>
                      <span>Sample Processing Time</span>
                      <strong>
                        {document.processingTime}
                      </strong>
                    </div>

                  </div>

                  <div className="document-meta-item">

                    <Wallet size={19} />

                    <div>
                      <span>Sample Document Fee</span>
                      <strong>{document.fee}</strong>
                    </div>

                  </div>

                </div>

                {/* Request Button */}

                <Link
                  to={`/services/request/${document.id}`}
                  className="document-request-button"
                >
                  <FilePenLine size={17} />
                  Request Document
                  <ArrowRight size={17} />
                </Link>

              </article>
            );
          })}

        </div>

      </section>

      {/* Request Guidelines */}

      <section className="document-guidelines">

        <div className="document-guidelines-heading">

          <div className="document-guidelines-icon">
            <ClipboardList size={25} />
          </div>

          <div>
            <h2>Before You Request</h2>
            <p>
              Follow these guidelines when using the
              resident document services.
            </p>
          </div>

        </div>

        <div className="document-guidelines-grid">

          <div className="document-guideline-item">

            <span className="document-step-number">
              01
            </span>

            <div>
              <h3>Choose Your Document</h3>
              <p>
                Select the certificate or clearance
                appropriate for your intended purpose.
              </p>
            </div>

          </div>

          <div className="document-guideline-item">

            <span className="document-step-number">
              02
            </span>

            <div>
              <h3>Complete the Request Form</h3>
              <p>
                Provide the required fictional sample
                information in the application form.
              </p>
            </div>

          </div>

          <div className="document-guideline-item">

            <span className="document-step-number">
              03
            </span>

            <div>
              <h3>Review Your Application</h3>
              <p>
                Check the information before proceeding
                to the simulated confirmation.
              </p>
            </div>

          </div>

          <div className="document-guideline-item">

            <span className="document-step-number">
              04
            </span>

            <div>
              <h3>Track Your Request</h3>
              <p>
                Visit My Requests to explore sample
                application statuses.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Help and Support */}

      <section className="document-help-panel">

        <div className="document-help-content">

          <div className="document-help-icon">
            <CircleHelp size={26} />
          </div>

          <div>
            <h3>Need Help Choosing a Document?</h3>

            <p>
              Visit our Help & Support section for
              additional information about resident services.
            </p>
          </div>

        </div>

        <Link
          to="/help"
          className="document-help-button"
        >
          Help & Support
          <ArrowRight size={17} />
        </Link>

      </section>

      {/* Prototype Disclaimer */}

      <div className="document-prototype-notice">

        <Info size={20} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            Document requirements, fees, and processing
            times are illustrative only. No actual document
            applications, payments, or government
            transactions are processed through this portal.
          </p>

        </div>

      </div>

    </div>
  );
}

export default DocumentServices;