import {
  Link,
  useNavigate,
  useLocation,
  useSearchParams,
} from "react-router-dom";

import {
  MessageSquare,
  Plus,
  ClipboardList,
  Send,
  Clock3,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Info,
  ShieldCheck,
  AlertTriangle,
  CircleHelp,
  MapPin,
  CalendarDays,
} from "lucide-react";

import ConcernCategoryCard from "../components/ConcernCategoryCard";
import ConcernStatusBadge from "../components/ConcernStatusBadge";
import ConcernPreview from "../components/ConcernPreview";

import {
  concernCategories,
  communityConcerns,
  getLatestConcerns,
  formatConcernDate,
} from "../data/concernData";

import {
  DEMO_CONCERN_REFERENCE,
} from "../data/concernDemoData";

import "../styles/CommunityConcerns.css";

function CommunityConcerns() {
  const navigate = useNavigate();

  const location = useLocation();

  const [searchParams] = useSearchParams();

  const requestedConcernId =
    searchParams.get("concern");

  const concernPreview =
    location.state?.concernPreview;

  const hasValidPreview =
    requestedConcernId === DEMO_CONCERN_REFERENCE &&
    concernPreview?.id === requestedConcernId &&
    concernPreview?.isSimulation === true;

  const recentConcerns =
    getLatestConcerns(3);

  /* Concern Statistics */

  const concernStatistics = [
    {
      id: 1,
      label: "Total Concerns",
      value: communityConcerns.length,
      icon: ClipboardList,
      color: "green",
    },
    {
      id: 2,
      label: "Submitted",
      value: communityConcerns.filter(
        (concern) => concern.status === "Submitted"
      ).length,
      icon: Send,
      color: "blue",
    },
    {
      id: 3,
      label: "Under Review",
      value: communityConcerns.filter(
        (concern) => concern.status === "Under Review"
      ).length,
      icon: Clock3,
      color: "amber",
    },
    {
      id: 4,
      label: "In Progress",
      value: communityConcerns.filter(
        (concern) => concern.status === "In Progress"
      ).length,
      icon: Wrench,
      color: "purple",
    },
    {
      id: 5,
      label: "Resolved",
      value: communityConcerns.filter(
        (concern) => concern.status === "Resolved"
      ).length,
      icon: CheckCircle2,
      color: "green",
    },
  ];

 /* Concern Submission Navigation */

function handleCategorySelect(category) {
  navigate(
    `/concerns/submit?category=${encodeURIComponent(category.id)}`
  );
}

function handleNewConcern() {
  navigate("/concerns/submit");
}

/* Temporary Concern Tracking Preview */

if (hasValidPreview) {
  return (
    <ConcernPreview concern={concernPreview} />
  );
}

return (
  <div className="community-concerns-page">

      {/* Page Banner */}

<section className="concerns-hero">

  {/* Decorative Background Icon */}

  <div
    className="concerns-hero-decoration"
    aria-hidden="true"
  >
    <MessageSquare
      size={280}
      strokeWidth={0.7}
    />
  </div>

  {/* Hero Content */}

  <div className="concerns-hero-content">

    <span className="concerns-hero-label">
      <MessageSquare size={15} />
      COMMUNITY PARTICIPATION
    </span>

    <h1>Community Concerns</h1>

    <p>
      Help build a safer, cleaner, and more responsive
      community by reporting non-emergency concerns and
      monitoring their illustrative statuses through
      the resident portal.
    </p>

    {/* Hero Action Buttons */}

    <div className="concerns-hero-actions">

      <button
        type="button"
        className="concerns-hero-button"
        onClick={handleNewConcern}
      >
        <Plus size={20} />
        Submit a Concern
        <ArrowRight size={18} />
      </button>

      <Link
        to="/concerns/history"
        className="concerns-hero-history-button"
      >
        <ClipboardList size={19} />
        My Concern History
      </Link>

    </div>

  </div>

  {/* Hero Illustration */}

  <div className="concerns-hero-icon">
    <MessageSquare
      size={62}
      strokeWidth={1.5}
    />
  </div>

</section>

      {/* Unavailable Temporary Concern */}

{requestedConcernId === DEMO_CONCERN_REFERENCE &&
  !hasValidPreview && (

    <div
      className="concerns-selection-notice"
      role="status"
    >

      <Info size={23} />

      <div>

        <strong>
          Concern Preview Unavailable
        </strong>

        <p>
          This temporary concern preview is
          unavailable. You may complete another
          fictional concern submission to
          generate a new demonstration record.
        </p>

      </div>

      <Link
        to="/concerns"
        className="btn-secondary"
      >
        Clear Selection
      </Link>

    </div>

)}

      {/* Concern Statistics */}

      <section className="concerns-section">

        <div className="concerns-section-heading">

          <h2>My Concerns Overview</h2>

          <p>
            Monitor the status of your fictional
            community concern records.
          </p>

        </div>

        <div className="concerns-statistics-grid">

          {concernStatistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <article
                key={statistic.id}
                className="concerns-stat-card"
              >

                <div
                  className={`concerns-stat-icon ${statistic.color}`}
                >
                  <Icon size={23} />
                </div>

                <strong>{statistic.value}</strong>

                <span>{statistic.label}</span>

              </article>
            );
          })}

        </div>

      </section>

      {/* Concern Categories */}

      <section className="concerns-section">

        <div className="concerns-section-heading">

          <h2>What Would You Like to Report?</h2>

          <p>
            Select the category that best
            describes your community concern.
          </p>

        </div>

        <div className="concerns-category-grid">

          {concernCategories.map((category) => (

            <ConcernCategoryCard
              key={category.id}
              category={category}
              onSelect={handleCategorySelect}
            />

          ))}

        </div>

      </section>

      {/* Recent Community Concerns */}

      <section className="concerns-section">

        <div className="concerns-section-heading">

          <h2>Recent Community Concerns</h2>

          <p>
            A preview of your latest fictional
            community concern records.
          </p>

        </div>

        <div className="recent-concerns-card">

          {recentConcerns.map((concern) => (

            <article
              key={concern.id}
              className="recent-concern-row"
            >

              <div className="recent-concern-icon">
                <MessageSquare size={24} />
              </div>

              <div className="recent-concern-content">

                <span className="recent-concern-reference">
                  {concern.id}
                </span>

                <h3>{concern.title}</h3>

                <p>{concern.category}</p>

                <div className="recent-concern-meta">

                  <span>
                    <MapPin size={14} />
                    {concern.location}
                  </span>

                  <span>
                    <CalendarDays size={14} />

                    <time dateTime={concern.dateSubmitted}>
                      {formatConcernDate(
                        concern.dateSubmitted
                      )}
                    </time>
                  </span>

                </div>

              </div>

              <div className="recent-concern-actions">

  <ConcernStatusBadge
    status={concern.status}
  />

  <Link
    to={`/concerns/history?concern=${concern.id}`}
    className="recent-concern-view"
  >
    View Details
    <ArrowRight size={15} />
  </Link>

</div>

            </article>

          ))}

          <div className="recent-concerns-footer">

  <Info size={17} />

  <p>
    Showing {recentConcerns.length} of{" "}
    {communityConcerns.length} sample
    concern records.
  </p>

  <Link
    to="/concerns/history"
    className="recent-concerns-history-link"
  >
    View All Concerns
    <ArrowRight size={17} />
  </Link>

</div>

        </div>

      </section>

      {/* Reporting Guidelines */}

      <section className="concerns-section">

        <div className="concerns-section-heading">

          <h2>Responsible Reporting Guidelines</h2>

          <p>
            Review these reminders before
            preparing a community concern.
          </p>

        </div>

        <div className="concerns-guidelines-grid">

          <article className="concerns-guideline-card">

            <div className="concerns-guideline-icon">
              <ClipboardList size={25} />
            </div>

            <h3>Provide Clear Information</h3>

            <p>
              Select the appropriate category
              and describe the concern clearly
              and accurately.
            </p>

          </article>

          <article className="concerns-guideline-card">

            <div className="concerns-guideline-icon">
              <MapPin size={25} />
            </div>

            <h3>Identify the Location</h3>

            <p>
              Provide a fictional location
              that helps demonstrate where
              the concern occurred.
            </p>

          </article>

          <article className="concerns-guideline-card">

            <div className="concerns-guideline-icon">
              <ShieldCheck size={25} />
            </div>

            <h3>Protect Personal Information</h3>

            <p>
              Avoid including actual names,
              private addresses, identification
              numbers, or sensitive information.
            </p>

          </article>

        </div>

      </section>

      {/* Emergency Reminder */}

      <div className="concerns-emergency-notice">

        <AlertTriangle size={26} />

        <div>

          <strong>Not an Emergency Reporting Service</strong>

          <p>
            This academic prototype cannot contact
            emergency responders or barangay personnel.
            For real emergencies, contact the
            appropriate emergency services directly.
          </p>

        </div>

      </div>

      {/* Help Section */}

      <section className="concerns-help-card">

        <div className="concerns-help-icon">
          <CircleHelp size={28} />
        </div>

        <div className="concerns-help-content">

          <h2>Need Help Reporting a Concern?</h2>

          <p>
            Explore the resident portal's help
            and support information.
          </p>

        </div>

        <Link
          to="/help"
          className="btn-secondary"
        >
          Help & Support
          <ArrowRight size={17} />
        </Link>

      </section>

      {/* Academic Prototype Notice */}

      <div className="concerns-prototype-notice">

        <Info size={22} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All community concerns, locations,
            reference numbers, and statuses
            displayed on this page are fictional.
            No actual concern is submitted,
            transmitted, or processed by a
            barangay office.
          </p>

        </div>

      </div>

    </div>
  );
}

export default CommunityConcerns;