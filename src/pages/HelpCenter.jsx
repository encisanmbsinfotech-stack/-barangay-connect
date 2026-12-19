import { useState } from "react";

import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  BookOpen,
  Landmark,
  MapPin,
  CalendarDays,
  Clock3,
  Mail,
  Phone,
  ShieldCheck,
  Info,
  RotateCcw,
  LayoutDashboard,
  Megaphone,
  UserRound,
} from "lucide-react";

import HelpSearch from "../components/HelpSearch";
import FAQAccordion from "../components/FAQAccordion";
import HelpGuideCard from "../components/HelpGuideCard";

import {
  faqCategories,
  frequentlyAskedQuestions,
  helpGuides,
} from "../data/helpData";

import {
  barangayOffice,
} from "../data/announcementData";

import "../styles/HelpCenter.css";

function HelpCenter() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const normalizedSearch =
    searchTerm.trim().toLowerCase();

  const filteredQuestions =
    frequentlyAskedQuestions.filter((item) => {

      const searchableText = [
        item.question,
        item.answer,
        item.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableText.includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

  function resetFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <div className="help-center-page">

      {/* Back Navigation */}

      <Link
        to="/dashboard"
        className="help-back-link"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      {/* Hero Banner */}

      <section className="help-hero">

        <div
          className="help-hero-decoration"
          aria-hidden="true"
        >
          <CircleHelp
            size={300}
            strokeWidth={0.7}
          />
        </div>

        <div className="help-hero-content">

          <span className="help-hero-label">
            <CircleHelp size={15} />
            RESIDENT ASSISTANCE CENTER
          </span>

          <h1>How Can We Help You?</h1>

          <p>
            Find answers to frequently asked
            questions, explore resident service
            guides, and learn how to navigate
            the BarangayConnect portal.
          </p>

          <HelpSearch
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <small>
            Search topics such as documents,
            requests, concerns, or accounts.
          </small>

        </div>

        <div className="help-hero-icon">
          <CircleHelp
            size={68}
            strokeWidth={1.5}
          />
        </div>

      </section>

      {/* Quick Information */}

      <section className="help-overview-grid">

        <article className="help-overview-card">

          <div className="help-overview-icon green">
            <CircleHelp size={25} />
          </div>

          <div>
            <strong>
              {frequentlyAskedQuestions.length}
            </strong>

            <span>Frequently Asked Questions</span>
          </div>

        </article>

        <article className="help-overview-card">

          <div className="help-overview-icon blue">
            <BookOpen size={25} />
          </div>

          <div>
            <strong>{helpGuides.length}</strong>
            <span>Resident Service Guides</span>
          </div>

        </article>

        <article className="help-overview-card">

          <div className="help-overview-icon amber">
            <ShieldCheck size={25} />
          </div>

          <div>
            <strong>Demo</strong>
            <span>Academic Support Environment</span>
          </div>

        </article>

      </section>

      {/* Main Help Layout */}

      <div className="help-main-layout">

        {/* Frequently Asked Questions */}

        <section className="help-faq-section">

          <div className="help-section-heading">

            <span>SELF-SERVICE ASSISTANCE</span>

            <h2>Frequently Asked Questions</h2>

            <p>
              Browse common questions about
              the resident portal.
            </p>

          </div>

          {/* FAQ Category Filters */}

          <div className="help-category-filters">

            {faqCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`help-category-button ${
                  selectedCategory === category
                    ? "active"
                    : ""
                }`}
                aria-pressed={
                  selectedCategory === category
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>
            ))}

          </div>

          {/* Search Results */}

          <div className="help-results-heading">

            <p role="status">
              Showing {filteredQuestions.length} of{" "}
              {frequentlyAskedQuestions.length} questions
            </p>

            {(searchTerm ||
              selectedCategory !== "All") && (

              <button
                type="button"
                className="help-reset-button"
                onClick={resetFilters}
              >
                <RotateCcw size={15} />
                Reset Filters
              </button>

            )}

          </div>

          <FAQAccordion
            key={`${selectedCategory}:${searchTerm}`}
            questions={filteredQuestions}
            onReset={resetFilters}
          />

        </section>

        {/* Help Sidebar */}

        <aside className="help-sidebar">

          {/* Barangay Office Information */}

          <section className="help-sidebar-card">

            <div className="help-sidebar-heading">

              <div className="help-sidebar-icon">
                <Landmark size={25} />
              </div>

              <div>
                <h2>Barangay Office</h2>
                <p>Fictional contact information</p>
              </div>

            </div>

            <div className="help-office-highlight">

              <Landmark size={35} />

              <h3>{barangayOffice.name}</h3>

              <p>{barangayOffice.office}</p>

            </div>

            <div className="help-office-fields">

              <div className="help-office-field">

                <MapPin size={19} />

                <div>
                  <span>Office Address</span>
                  <strong>
                    {barangayOffice.address}
                  </strong>
                </div>

              </div>

              <div className="help-office-field">

                <CalendarDays size={19} />

                <div>
                  <span>Office Days</span>
                  <strong>
                    {barangayOffice.officeDays}
                  </strong>
                </div>

              </div>

              <div className="help-office-field">

                <Clock3 size={19} />

                <div>
                  <span>Office Hours</span>
                  <strong>
                    {barangayOffice.officeHours}
                  </strong>
                </div>

              </div>

              <div className="help-office-field">

                <Mail size={19} />

                <div>
                  <span>Sample Email Address</span>
                  <strong>
                    {barangayOffice.email}
                  </strong>
                </div>

              </div>

              <div className="help-office-field">

                <Phone size={19} />

                <div>
                  <span>Contact Number</span>
                  <strong>
                    {barangayOffice.contactNumber}
                  </strong>
                </div>

              </div>

            </div>

            <div className="help-office-notice">

              <Info size={17} />

              <p>
                Office details are fictional.
                No actual contact service is
                available through this prototype.
              </p>

            </div>

          </section>

          {/* Privacy Card */}

          <section className="help-privacy-card">

            <ShieldCheck size={32} />

            <h3>Your Privacy Matters</h3>

            <p>
              BarangayConnect is an academic
              demonstration. Please do not
              enter real personal information
              or confidential documents into
              the sample forms.
            </p>

          </section>

          {/* Quick Navigation */}

          <section className="help-sidebar-card">

            <div className="help-sidebar-heading">

              <div className="help-sidebar-icon">
                <LayoutDashboard size={24} />
              </div>

              <div>
                <h2>Quick Navigation</h2>
                <p>Explore other portal sections.</p>
              </div>

            </div>

            <div className="help-quick-links">

              <Link to="/dashboard">
                <LayoutDashboard size={19} />
                <span>Dashboard</span>
                <ArrowRight size={16} />
              </Link>

              <Link to="/announcements">
                <Megaphone size={19} />
                <span>Announcements</span>
                <ArrowRight size={16} />
              </Link>

              <Link to="/profile">
                <UserRound size={19} />
                <span>My Profile</span>
                <ArrowRight size={16} />
              </Link>

            </div>

          </section>

        </aside>

      </div>

      {/* Resident Service Guides */}

      <section className="help-guides-section">

        <div className="help-section-heading">

          <span>STEP-BY-STEP ASSISTANCE</span>

          <h2>Resident Service Guides</h2>

          <p>
            Follow these simple instructions
            to explore the available services.
          </p>

        </div>

        <div className="help-guides-grid">

          {helpGuides.map((guide) => (
            <HelpGuideCard
              key={guide.id}
              guide={guide}
            />
          ))}

        </div>

      </section>

      {/* Academic Prototype Notice */}

      <div className="help-academic-notice">

        <Info size={23} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All information, services, office
            details, and processing workflows
            displayed in BarangayConnect are
            fictional and intended for academic
            demonstration. This portal does not
            provide actual government services,
            emergency response, or live assistance.
          </p>

        </div>

      </div>

      {/* Bottom Navigation */}

      <div className="help-page-actions">

        <Link
          to="/dashboard"
          className="btn-primary"
        >
          <LayoutDashboard size={19} />
          Return to Dashboard
        </Link>

        <Link
          to="/services"
          className="btn-secondary"
        >
          <BookOpen size={19} />
          Explore Services
        </Link>

      </div>

    </div>
  );
}

export default HelpCenter;