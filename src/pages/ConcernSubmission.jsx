import { useState } from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  UserRound,
  ClipboardList,
  MapPin,
  Info,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  FileText,
  CheckCircle2,
  CircleHelp,
} from "lucide-react";

import ConcernStepper from "../components/ConcernStepper";
import ConcernReview from "../components/ConcernReview";
import ConcernConfirmation from "../components/ConcernConfirmation";

import { resident } from "../data/residentData";

import {
  concernCategories,
  getConcernCategoryById,
} from "../data/concernData";

import {
  initialConcernForm,
  sampleConcernForms,
} from "../data/concernFormData";

import "../styles/ConcernSubmission.css";

/* Main Concern Submission Page */

function ConcernSubmission() {
  const [searchParams] = useSearchParams();

  const requestedCategory =
    searchParams.get("category") || "";

  const selectedCategory =
    getConcernCategoryById(requestedCategory);

  return (
    <ConcernSubmissionForm
      key={requestedCategory}
      initialCategory={selectedCategory?.id || ""}
    />
  );
}

/* Concern Submission Form */

function ConcernSubmissionForm({
  initialCategory,
}) {
  const [formData, setFormData] = useState({
    ...initialConcernForm,
    categoryId: initialCategory,
  });

  const [formNotice, setFormNotice] =
    useState("");

  const [currentStep, setCurrentStep] =
    useState(1);

  const selectedCategory =
    getConcernCategoryById(formData.categoryId);

  /* Handle Form Input Changes */

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setFormData((previousData) => ({
      ...previousData,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));

    setFormNotice("");
  }

  /* Fill Fictional Sample Information */

  function fillSampleConcern() {
    const categoryId =
      formData.categoryId || "waste-management";

    const sample =
      sampleConcernForms[categoryId];

    setFormData({
      ...initialConcernForm,

      categoryId,

      ...sample,

      additionalInformation:
        "Additional fictional information for academic demonstration only.",

      declaration: false,
    });

    setFormNotice("");
  }

  /* Reset Form */

  function resetForm() {
    setFormData({
      ...initialConcernForm,
      categoryId: initialCategory,
    });

    setFormNotice("");
  }

  /* Form Validation */

  function handleSubmit(event) {
    event.preventDefault();

    if (!selectedCategory) {
      setFormNotice(
        "Please select a valid concern category."
      );

      return;
    }

    if (formData.title.trim().length < 5) {
      setFormNotice(
        "Please enter a concern title containing at least 5 characters."
      );

      return;
    }

    if (formData.location.trim().length < 5) {
      setFormNotice(
        "Please provide a fictional location containing at least 5 characters."
      );

      return;
    }

    if (formData.description.trim().length < 20) {
      setFormNotice(
        "Please provide a concern description containing at least 20 characters."
      );

      return;
    }

    if (!formData.declaration) {
      setFormNotice(
        "Please confirm the academic prototype declaration."
      );

      return;
    }

    setFormNotice("");
    setCurrentStep(2);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  /* Return to Concern Form */

function handleEditConcern() {
  setCurrentStep(1);

  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
}

/* Complete Simulated Submission */

function handleConfirmConcern() {
  setCurrentStep(3);

  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
}

  /* Concern Confirmation Interface */

if (currentStep === 3) {
  return (
    <div className="concern-submission-page">

      <div className="concern-submission-heading">

        <span>CONCERN CONFIRMATION</span>

        <h1>Submission Confirmation</h1>

        <p>
          Your community concern submission
          simulation has been completed.
        </p>

      </div>

      <ConcernStepper currentStep={3} />

      <ConcernConfirmation
        selectedCategory={selectedCategory}
        formData={formData}
      />

    </div>
  );
}

/* Concern Review Interface */

if (currentStep === 2) {
  return (
    <div className="concern-submission-page">

      <button
        type="button"
        className="concern-submission-back"
        onClick={handleEditConcern}
      >
        <ArrowLeft size={18} />
        Back to Concern Details
      </button>

      <div className="concern-submission-heading">

        <span>CONCERN REVIEW</span>

        <h1>Review Your Concern</h1>

        <p>
          Verify your fictional concern information
          before completing the simulation.
        </p>

      </div>

      <ConcernStepper currentStep={2} />

      <ConcernReview
        selectedCategory={selectedCategory}
        formData={formData}
        onEdit={handleEditConcern}
        onConfirm={handleConfirmConcern}
      />

    </div>
  );
}

  /* Main Form Interface */

  return (
    <div className="concern-submission-page">

      {/* Back Navigation */}

      <Link
        to="/concerns"
        className="concern-submission-back"
      >
        <ArrowLeft size={18} />
        Back to Community Concerns
      </Link>

      {/* Page Heading */}

      <div className="concern-submission-heading">

        <span>COMMUNITY CONCERN REPORT</span>

        <h1>Submit a Community Concern</h1>

        <p>
          Complete the fictional reporting form
          to demonstrate the community concern
          submission process.
        </p>

      </div>

      {/* Submission Progress */}

      <ConcernStepper currentStep={1} />

      {/* Academic Demonstration Notice */}

      <div className="concern-form-notice">

        <Info size={23} />

        <div>

          <strong>Academic Demonstration Form</strong>

          <p>
            Use fictional information only.
            This form does not transmit or save
            actual reports to a barangay office.
          </p>

        </div>

      </div>

      {/* Main Layout */}

      <div className="concern-submission-layout">

        {/* Main Form */}

        <form
          className="concern-report-form"
          onSubmit={handleSubmit}
        >

          {/* Resident Information */}

          <section className="concern-form-card">

            <div className="concern-form-card-heading">

              <div className="concern-form-heading-icon">
                <UserRound size={23} />
              </div>

              <div>

                <h2>Resident Information</h2>

                <p>
                  Your fictional resident account
                  information.
                </p>

              </div>

            </div>

            <div className="concern-form-field-grid">

              <div className="concern-form-field">

                <label htmlFor="concern-resident-name">
                  Full Name
                </label>

                <input
                  id="concern-resident-name"
                  type="text"
                  value={resident.fullName}
                  readOnly
                />

              </div>

              <div className="concern-form-field">

                <label htmlFor="concern-resident-id">
                  Resident ID
                </label>

                <input
                  id="concern-resident-id"
                  type="text"
                  value={resident.id}
                  readOnly
                />

              </div>

              <div className="concern-form-field concern-field-full">

                <label htmlFor="concern-resident-address">
                  Registered Sample Address
                </label>

                <input
                  id="concern-resident-address"
                  type="text"
                  value={resident.address}
                  readOnly
                />

              </div>

            </div>

          </section>

          {/* Concern Information */}

          <section className="concern-form-card">

            <div className="concern-form-card-heading">

              <div className="concern-form-heading-icon">
                <MessageSquare size={23} />
              </div>

              <div>

                <h2>Concern Information</h2>

                <p>
                  Provide information about the
                  fictional community issue.
                </p>

              </div>

            </div>

            <button
              type="button"
              className="concern-sample-button"
              onClick={fillSampleConcern}
            >
              <FileText size={17} />
              Fill Sample Concern
            </button>

            <div className="concern-form-fields">

              {/* Concern Category */}

              <div className="concern-form-field">

                <label htmlFor="concern-category">
                  Concern Category
                  <span className="concern-required"> *</span>
                </label>

                <select
                  id="concern-category"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select a concern category
                  </option>

                  {concernCategories.map((category) => (

                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.title}
                    </option>

                  ))}

                </select>

                {selectedCategory && (

                  <small>
                    {selectedCategory.description}
                  </small>

                )}

              </div>

              {/* Concern Title */}

              <div className="concern-form-field">

                <label htmlFor="concern-title">
                  Concern Title
                  <span className="concern-required"> *</span>
                </label>

                <input
                  id="concern-title"
                  type="text"
                  name="title"
                  placeholder="Enter a short concern title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={100}
                  minLength={5}
                  required
                />

                <div className="concern-field-footer">

                  <small>
                    Provide a clear and concise title.
                  </small>

                  <small>
                    {formData.title.length}/100
                  </small>

                </div>

              </div>

              {/* Concern Location */}

              <div className="concern-form-field">

                <label htmlFor="concern-location">
                  Concern Location
                  <span className="concern-required"> *</span>
                </label>

                <div className="concern-location-input">

                  <MapPin size={19} />

                  <input
                    id="concern-location"
                    type="text"
                    name="location"
                    placeholder="Example: Sample Street, Zone A"
                    value={formData.location}
                    onChange={handleChange}
                    maxLength={150}
                    minLength={5}
                    required
                  />

                </div>

                <div className="concern-field-footer">

                  <small>
                    Use a fictional location only.
                  </small>

                  <small>
                    {formData.location.length}/150
                  </small>

                </div>

              </div>

              {/* Concern Description */}

              <div className="concern-form-field">

                <label htmlFor="concern-description">
                  Concern Description
                  <span className="concern-required"> *</span>
                </label>

                <textarea
                  id="concern-description"
                  name="description"
                  placeholder="Describe the fictional community concern..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  maxLength={500}
                  minLength={20}
                  required
                />

                <div className="concern-field-footer">

                  <small>
                    Minimum of 20 characters.
                  </small>

                  <small>
                    {formData.description.length}/500
                  </small>

                </div>

              </div>

              {/* Additional Information */}

              <div className="concern-form-field">

                <label htmlFor="concern-additional">
                  Additional Information

                  <span className="concern-optional">
                    {" "}(Optional)
                  </span>

                </label>

                <textarea
                  id="concern-additional"
                  name="additionalInformation"
                  placeholder="Provide any additional fictional information..."
                  value={formData.additionalInformation}
                  onChange={handleChange}
                  rows={4}
                  maxLength={300}
                />

                <div className="concern-field-footer">

                  <small>
                    Avoid sensitive or personal information.
                  </small>

                  <small>
                    {formData.additionalInformation.length}/300
                  </small>

                </div>

              </div>

            </div>

          </section>

          {/* Declaration */}

          <section className="concern-form-card">

            <div className="concern-form-card-heading">

              <div className="concern-form-heading-icon">
                <ShieldCheck size={23} />
              </div>

              <div>

                <h2>Academic Declaration</h2>

                <p>
                  Confirm the purpose of this report.
                </p>

              </div>

            </div>

            <label className="concern-declaration">

              <input
                type="checkbox"
                name="declaration"
                checked={formData.declaration}
                onChange={handleChange}
                required
              />

              <span>

                I confirm that all information
                provided is fictional and intended
                solely for academic demonstration.
                I understand that no actual community
                concern will be submitted or processed.

              </span>

            </label>

          </section>

          {/* Validation Notice */}

          {formNotice && (

            <div
              className="concern-validation-notice"
              role="alert"
            >
              <AlertTriangle size={22} />

              <p>{formNotice}</p>
            </div>

          )}

          {/* Form Actions */}

          <div className="concern-form-actions">

            <button
              type="button"
              className="btn-secondary"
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

        {/* Information Sidebar */}

        <aside className="concern-form-sidebar">

          {/* Concern Summary */}

          <section className="concern-form-summary">

            <div className="concern-form-summary-header">

              <ClipboardList size={25} />

              <div>

                <h2>Concern Summary</h2>

                <p>Live application preview</p>

              </div>

            </div>

            <div className="concern-form-summary-body">

              <div className="concern-summary-row">

                <span>Applicant</span>

                <strong>{resident.fullName}</strong>

              </div>

              <div className="concern-summary-row">

                <span>Category</span>

                <strong>
                  {selectedCategory?.title ||
                    "Not selected"}
                </strong>

              </div>

              <div className="concern-summary-row">

                <span>Concern Title</span>

                <strong>
                  {formData.title.trim() ||
                    "Not provided"}
                </strong>

              </div>

              <div className="concern-summary-row">

                <span>Location</span>

                <strong>
                  {formData.location.trim() ||
                    "Not provided"}
                </strong>

              </div>

              <div className="concern-summary-row">

                <span>Report Type</span>

                <strong>Fictional Sample</strong>

              </div>

              <div className="concern-summary-row">

                <span>Current Stage</span>

                <strong>Concern Details</strong>

              </div>

            </div>

          </section>

          {/* Reporting Checklist */}

          <section className="concern-form-card">

            <div className="concern-form-card-heading">

              <div className="concern-form-heading-icon">
                <CheckCircle2 size={23} />
              </div>

              <div>

                <h2>Reporting Checklist</h2>

                <p>
                  Before continuing to review
                </p>

              </div>

            </div>

            <ul className="concern-report-checklist">

              <li>
                <CheckCircle2 size={18} />
                Select an appropriate category.
              </li>

              <li>
                <CheckCircle2 size={18} />
                Provide a clear concern title.
              </li>

              <li>
                <CheckCircle2 size={18} />
                Identify a fictional location.
              </li>

              <li>
                <CheckCircle2 size={18} />
                Describe the concern accurately.
              </li>

              <li>
                <CheckCircle2 size={18} />
                Avoid real personal information.
              </li>

            </ul>

          </section>

          {/* Emergency Notice */}

          <div className="concern-form-emergency">

            <AlertTriangle size={25} />

            <div>

              <strong>Non-Emergency Reports Only</strong>

              <p>
                This prototype cannot contact
                emergency responders. For real
                emergencies, contact the appropriate
                emergency services directly.
              </p>

            </div>

          </div>

          {/* Help Card */}

          <section className="concern-form-card">

            <div className="concern-form-card-heading">

              <div className="concern-form-heading-icon">
                <CircleHelp size={23} />
              </div>

              <div>

                <h2>Need Assistance?</h2>

                <p>
                  Resident help and support
                </p>

              </div>

            </div>

            <Link
              to="/help"
              className="btn-secondary concern-help-link"
            >
              Help & Support
              <ArrowRight size={17} />
            </Link>

          </section>

        </aside>

      </div>

    </div>
  );
}

export default ConcernSubmission;