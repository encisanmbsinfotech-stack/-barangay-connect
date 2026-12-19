import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  FileText,
  UserRound,
  ClipboardList,
  Clock3,
  Wallet,
  CheckCircle2,
  ShieldCheck,
  Info,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

import RequestStepper from "../components/RequestStepper";
import RequestReview from "../components/RequestReview";
import RequestConfirmation from "../components/RequestConfirmation";

import { resident } from "../data/residentData";
import { documentServices } from "../data/documentData";

import "../styles/DocumentRequest.css";

/* Initial Application Details */

const initialFormData = {
  purpose: "",
  otherPurpose: "",
  copies: "1",
  additionalInformation: "",
  declaration: false,
};

function DocumentRequest() {
  const { documentId } = useParams();

  const selectedDocument = documentServices.find(
    (document) => document.id === documentId
  );

  /* Invalid Document Route */

  if (!selectedDocument) {
    return (
      <div className="request-not-found card">

        <AlertCircle size={52} />

        <h1>Document Not Found</h1>

        <p>
          The selected document service is unavailable.
          Please choose an available document.
        </p>

        <Link to="/services" className="btn-primary">
          <ArrowLeft size={17} />
          Back to Document Services
        </Link>

      </div>
    );
  }

  return (
    <DocumentRequestForm
      key={selectedDocument.id}
      selectedDocument={selectedDocument}
    />
  );
}

/* Reusable Document Request Form */

function DocumentRequestForm({ selectedDocument }) {
  const [formData, setFormData] = useState({
    ...initialFormData,
  });

  const [formNotice, setFormNotice] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

  /* Handle Form Changes */

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFormNotice("");
  }

  /* Fill Fictional Sample Information */

  function fillSampleApplication() {
    setFormData({
      purpose: selectedDocument.purposes[0],
      otherPurpose: "",
      copies: "1",
      additionalInformation:
        "This is a fictional application for academic demonstration purposes.",
      declaration: false,
    });

    setFormNotice("");
  }

  /* Reset Form */

  function resetForm() {
    setFormData({ ...initialFormData });
    setFormNotice("");
  }

  /* Temporary Form Preview */

  function handleSubmit(event) {
  event.preventDefault();

  if (
    formData.purpose === "Other" &&
    !formData.otherPurpose.trim()
  ) {
    setFormNotice("Please specify your sample purpose.");
    return;
  }

  setFormNotice("");
  setCurrentStep(2);

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}

/* Return to Application Form */

function handleEditApplication() {
  setCurrentStep(1);

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}
  /* Complete the Simulated Application */

function handleConfirmApplication() {
  setCurrentStep(3);

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}

  /* Calculate Illustrative Fee */

  const unitFee =
    selectedDocument.fee === "Free"
      ? 0
      : Number(
          selectedDocument.fee.replace(/[₱,]/g, "")
        );

  const totalFee = unitFee * Number(formData.copies);

  const formattedTotalFee =
    totalFee === 0
      ? "Free"
      : new Intl.NumberFormat("en-PH", {
          style: "currency",
          currency: "PHP",
        }).format(totalFee);

    /* Request Confirmation Screen */

if (currentStep === 3) {
  return (
    <div className="document-request-page">

      <div className="request-page-heading">

        <span className="request-page-label">
          APPLICATION CONFIRMATION
        </span>

        <h2>Application Complete</h2>

        <p>
          Your simulated document application
          has been completed.
        </p>

      </div>

      <RequestStepper currentStep={3} />

      <RequestConfirmation
        selectedDocument={selectedDocument}
        formData={formData}
        formattedTotalFee={formattedTotalFee}
      />

    </div>
  );
}    
        
    /* Review Application Screen */

if (currentStep === 2) {
  return (
    <div className="document-request-page">

      <button
        type="button"
        className="request-back-link"
        onClick={handleEditApplication}
        style={{
          background: "none",
          border: "none",
          padding: 0,
        }}
      >
        <ArrowLeft size={18} />
        Back to Application Details
      </button>

      <div className="request-page-heading">

        <span className="request-page-label">
          APPLICATION REVIEW
        </span>

        <h1>Review Your Application</h1>

        <p>
          Verify your sample application for{" "}
          {selectedDocument.title} before continuing.
        </p>

      </div>

      <RequestStepper currentStep={2} />

      <RequestReview
        selectedDocument={selectedDocument}
        formData={formData}
        formattedTotalFee={formattedTotalFee}
        onEdit={handleEditApplication}
        onConfirm={handleConfirmApplication}
      />

    </div>
  );
}

  return (
    <div className="document-request-page">

      {/* Back Navigation */}

      <Link
        to="/services"
        className="request-back-link"
      >
        <ArrowLeft size={18} />
        Back to Document Services
      </Link>

      {/* Page Heading */}

      <div className="request-page-heading">

        <span className="request-page-label">
          DOCUMENT APPLICATION
        </span>

        <h1>{selectedDocument.title}</h1>

        <p>
          Complete the sample application form below
          to explore the document request process.
        </p>

      </div>

      {/* Application Progress */}

      <RequestStepper currentStep={1} />

      {/* Demo Notice */}

      <div className="request-demo-notice">

        <Info size={21} />

        <div>
          <strong>Demonstration Mode</strong>

          <p>
            Please use fictional sample information only.
            No actual document request will be submitted
            to a barangay office.
          </p>
        </div>

      </div>

      <div className="request-form-layout">

        {/* Main Application Form */}

        <form
          className="request-application-form"
          onSubmit={handleSubmit}
        >

          {/* Resident Information */}

          <section className="request-form-section">

            <div className="request-form-section-heading">

              <div className="request-section-icon">
                <UserRound size={22} />
              </div>

              <div>
                <h2>Resident Information</h2>

                <p>
                  Your predefined demo account information.
                </p>
              </div>

            </div>

            <div className="request-fields-grid">

              <div className="request-field">

                <label htmlFor="residentId">
                  Resident ID
                </label>

                <input
                  id="residentId"
                  type="text"
                  value={resident.id}
                  readOnly
                />

              </div>

              <div className="request-field">

                <label htmlFor="fullName">
                  Full Name
                </label>

                <input
                  id="fullName"
                  type="text"
                  value={resident.fullName}
                  readOnly
                />

              </div>

              <div className="request-field request-field-full">

                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={resident.email}
                  readOnly
                />

              </div>

              <div className="request-field request-field-full">

                <label htmlFor="address">
                  Residential Address
                </label>

                <input
                  id="address"
                  type="text"
                  value={resident.address}
                  readOnly
                />

              </div>

            </div>

            <div className="request-readonly-note">

              <ShieldCheck size={16} />

              <span>
                Resident information is predefined
                for this academic prototype.
              </span>

            </div>

          </section>

          {/* Request Details */}

          <section className="request-form-section">

            <div className="request-form-section-heading">

              <div className="request-section-icon">
                <ClipboardList size={22} />
              </div>

              <div>
                <h2>Request Details</h2>

                <p>
                  Provide the details of your sample application.
                </p>
              </div>

            </div>

            {/* Sample Data Button */}

            <button
              type="button"
              className="request-fill-button"
              onClick={fillSampleApplication}
            >
              <FileText size={16} />
              Use Sample Application
            </button>

            <div className="request-fields-grid">

              <div className="request-field request-field-full">

                <label htmlFor="documentType">
                  Document Type
                </label>

                <input
                  id="documentType"
                  type="text"
                  value={selectedDocument.title}
                  readOnly
                />

              </div>

              <div className="request-field">

                <label htmlFor="purpose">
                  Purpose of Request
                  <span className="request-required"> *</span>
                </label>

                <select
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select a purpose
                  </option>

                  {selectedDocument.purposes.map(
                    (purpose) => (
                      <option
                        key={purpose}
                        value={purpose}
                      >
                        {purpose}
                      </option>
                    )
                  )}

                </select>

              </div>

              <div className="request-field">

                <label htmlFor="copies">
                  Number of Copies
                  <span className="request-required"> *</span>
                </label>

                <select
                  id="copies"
                  name="copies"
                  value={formData.copies}
                  onChange={handleChange}
                  required
                >

                  {[1, 2, 3, 4, 5].map((number) => (
                    <option
                      key={number}
                      value={number}
                    >
                      {number} {number === 1 ? "copy" : "copies"}
                    </option>
                  ))}

                </select>

              </div>

              {/* Conditional Other Purpose Field */}

              {formData.purpose === "Other" && (

                <div className="request-field request-field-full">

                  <label htmlFor="otherPurpose">
                    Specify Sample Purpose
                    <span className="request-required"> *</span>
                  </label>

                  <input
                    id="otherPurpose"
                    name="otherPurpose"
                    type="text"
                    placeholder="Enter a fictional purpose"
                    value={formData.otherPurpose}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />

                </div>

              )}

              <div className="request-field request-field-full">

                <label htmlFor="additionalInformation">
                  Additional Information
                  <span className="request-optional">
                    {" "}(Optional)
                  </span>
                </label>

                <textarea
                  id="additionalInformation"
                  name="additionalInformation"
                  rows={4}
                  maxLength={300}
                  placeholder="Enter fictional sample information only..."
                  value={formData.additionalInformation}
                  onChange={handleChange}
                />

                <span className="request-character-count">
                  {formData.additionalInformation.length}/300 characters
                </span>

              </div>

            </div>

          </section>

          {/* Declaration */}

          <section className="request-form-section">

            <div className="request-form-section-heading">

              <div className="request-section-icon">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h2>Applicant Declaration</h2>

                <p>
                  Confirm before continuing.
                </p>
              </div>

            </div>

            <label className="request-declaration">

              <input
                type="checkbox"
                name="declaration"
                checked={formData.declaration}
                onChange={handleChange}
                required
              />

              <span>
                I understand that this application uses
                fictional sample information and is intended
                for academic demonstration purposes only.
              </span>

            </label>

          </section>

          {/* Temporary Review Notice */}

          {formNotice && (

            <div
              className="request-form-notice"
              role="status"
            >
              <Info size={18} />
              <span>{formNotice}</span>
            </div>

          )}

          {/* Form Actions */}

          <div className="request-form-actions">

            <button
              type="button"
              className="request-reset-button"
              onClick={resetForm}
            >
              <RotateCcw size={17} />
              Reset Form
            </button>

            <button
              type="submit"
              className="btn-primary"
            >
              Continue to Review
              <ArrowRight size={18} />
            </button>

          </div>

        </form>

        {/* Application Summary */}

        <aside className="request-summary-column">

          <section className="request-summary-card">

            <div className="request-summary-header">

              <FileText size={24} />

              <div>
                <h2>Request Summary</h2>
                <p>Sample application overview</p>
              </div>

            </div>

            <div className="request-summary-body">

              <div className="request-summary-document">

                <div className="request-summary-document-icon">
                  <FileText size={27} />
                </div>

                <h3>{selectedDocument.title}</h3>

                <p>{selectedDocument.category}</p>

              </div>

              <div className="request-summary-row">

                <span>Purpose</span>

                <strong>
                  {formData.purpose === "Other"
                    ? formData.otherPurpose.trim() ||
                      "Not specified"
                    : formData.purpose || "Not selected"}
                </strong>

              </div>

              <div className="request-summary-row">

                <span>Number of Copies</span>

                <strong>{formData.copies}</strong>

              </div>

              <div className="request-summary-row">

                <span>Sample Fee per Copy</span>

                <strong>{selectedDocument.fee}</strong>

              </div>

              <div className="request-summary-total">

                <div>
                  <span>Estimated Sample Fee</span>
                  <strong>{formattedTotalFee}</strong>
                </div>

                <Wallet size={27} />

              </div>

              <div className="request-processing-time">

                <Clock3 size={21} />

                <div>
                  <span>Sample Processing Time</span>
                  <strong>
                    {selectedDocument.processingTime}
                  </strong>
                </div>

              </div>

            </div>

          </section>

          {/* Document Requirements */}

          <section className="request-summary-card">

            <div className="request-requirements-heading">

              <ClipboardList size={22} />

              <h2>Sample Requirements</h2>

            </div>

            <ul className="request-requirements-list">

              {selectedDocument.requirements.map(
                (requirement) => (
                  <li key={requirement}>
                    <CheckCircle2 size={17} />
                    <span>{requirement}</span>
                  </li>
                )
              )}

            </ul>

            <div className="request-requirements-note">

              <Info size={16} />

              <p>
                Requirements are displayed for
                demonstration only. No document uploads
                are necessary.
              </p>

            </div>

          </section>

          {/* Payment Notice */}

          <div className="request-payment-notice">

            <ShieldCheck size={22} />

            <div>
              <strong>No Actual Payment Required</strong>

              <p>
                All displayed fees are illustrative.
                No payment transaction will take place.
              </p>
            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default DocumentRequest;