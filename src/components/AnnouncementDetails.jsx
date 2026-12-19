import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Megaphone,
  Leaf,
  HeartPulse,
  Clock,
  CalendarDays,
  Landmark,
  Info,
  ShieldCheck,
  LayoutDashboard,
  CircleHelp,
} from "lucide-react";

import AnnouncementCard from "./AnnouncementCard";

import {
  getLatestAnnouncements,
  formatAnnouncementDate,
  barangayOffice,
} from "../data/announcementData";

import "../styles/AnnouncementDetails.css";

/* Announcement Icon Configuration */

const announcementIcons = {
  leaf: Leaf,
  health: HeartPulse,
  clock: Clock,
};

function AnnouncementDetails({ announcement }) {
  const Icon =
    announcementIcons[announcement.icon] ||
    Megaphone;

  /* Find Related Announcements */

  const relatedAnnouncements =
  getLatestAnnouncements()
    .filter(
      (item) => item.id !== announcement.id
    )
    .slice(0, 3);

  return (
    <div className="announcement-details-page">

      {/* Back Navigation */}

      <Link
        to="/announcements"
        className="announcement-details-back"
      >
        <ArrowLeft size={18} />
        Back to Announcements
      </Link>

      {/* Announcement Hero Banner */}

      <section
        className={`announcement-detail-hero ${announcement.color}`}
      >

        <div
          className="announcement-detail-decoration"
          aria-hidden="true"
        >
          <Icon
            size={280}
            strokeWidth={0.7}
          />
        </div>

        <div className="announcement-detail-hero-content">

          <span className="announcement-detail-category">
            <Icon size={15} />
            {announcement.category}
          </span>

          <h1>{announcement.title}</h1>

          <p>{announcement.description}</p>

          <div className="announcement-detail-meta">

            <span>
              <CalendarDays size={17} />

              <time dateTime={announcement.date}>
                {formatAnnouncementDate(announcement.date)}
              </time>
            </span>

            <span>
              <Landmark size={17} />
              {barangayOffice.name}
            </span>

          </div>

        </div>

        <div className="announcement-detail-hero-icon">
          <Icon size={60} strokeWidth={1.5} />
        </div>

      </section>

      {/* Main Announcement Layout */}

      <div className="announcement-detail-layout">

        {/* Main Article */}

        <article className="announcement-detail-article">

          <div className="announcement-detail-heading">

            <div className="announcement-detail-heading-icon">
              <Megaphone size={24} />
            </div>

            <div>
              <h2>Announcement Information</h2>

              <p>
                Full community announcement details
              </p>
            </div>

          </div>

          <div className="announcement-detail-introduction">

            <h2>{announcement.title}</h2>

            <p>{announcement.description}</p>

          </div>

          <div className="announcement-detail-body">

            <h3>Announcement Details</h3>

            <p>
              {announcement.details ||
                "No additional sample information is available."}
            </p>

          </div>

          {/* Resident Reminder */}

          <div className="announcement-detail-reminder">

            <Info size={23} />

            <div>

              <strong>Resident Reminder</strong>

              <p>
                Residents are encouraged to review
                community announcements and refer to
                appropriate official barangay channels
                for verified information.
              </p>

            </div>

          </div>

          {/* Article Source */}

          <div className="announcement-detail-source">

            <div className="announcement-detail-source-icon">
              <Landmark size={25} />
            </div>

            <div>

              <span>Sample Published By</span>

              <h3>{barangayOffice.name}</h3>

              <p>
                Community Information Office
              </p>

            </div>

          </div>

        </article>

        {/* Information Sidebar */}

        <aside className="announcement-detail-sidebar">

          {/* Announcement Summary */}

          <section className="announcement-detail-summary">

            <div className="announcement-detail-summary-header">

              <Info size={23} />

              <div>
                <h2>Announcement Overview</h2>
                <p>Publication information</p>
              </div>

            </div>

            <div className="announcement-detail-summary-body">

              <div className="announcement-detail-summary-row">

                <span>Category</span>

                <strong>
                  {announcement.category}
                </strong>

              </div>

              <div className="announcement-detail-summary-row">

                <span>Date Published</span>

                <strong>
                  {formatAnnouncementDate(announcement.date)}
                </strong>

              </div>

              <div className="announcement-detail-summary-row">

                <span>Published By</span>

                <strong>{barangayOffice.name}</strong>

              </div>

              <div className="announcement-detail-summary-row">

                <span>Information Type</span>

                <strong>Fictional Sample</strong>

              </div>

            </div>

          </section>

          {/* Barangay Office Information */}

          <section className="announcement-detail-office">

            <div className="announcement-detail-heading">

              <div className="announcement-detail-heading-icon">
                <Landmark size={23} />
              </div>

              <div>
                <h2>Barangay Office</h2>
                <p>Sample office information</p>
              </div>

            </div>

            <div className="announcement-office-item">

              <span>Office</span>

              <strong>{barangayOffice.office}</strong>

            </div>

            <div className="announcement-office-item">

              <span>Office Days</span>

              <strong>{barangayOffice.officeDays}</strong>

            </div>

            <div className="announcement-office-item">

              <span>Office Hours</span>

              <strong>{barangayOffice.officeHours}</strong>

            </div>

            <Link
              to="/help"
              className="btn-secondary"
            >
              <CircleHelp size={17} />
              Help & Support
            </Link>

          </section>

        </aside>

      </div>

      {/* Related Announcements */}

      {relatedAnnouncements.length > 0 && (

        <section className="announcement-related-section">

          <div className="announcement-related-heading">

            <div>

              <h2>More Community Announcements</h2>

              <p>
                Explore other fictional community updates.
              </p>

            </div>

            <Link
              to="/announcements"
              className="announcement-related-link"
            >
              View All
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="announcement-related-grid">

            {relatedAnnouncements.map((item) => (

              <AnnouncementCard
                key={item.id}
                announcement={item}
              />

            ))}

          </div>

        </section>

      )}

      {/* Navigation Actions */}

      <section className="announcement-detail-actions">

        <Link
          to="/announcements"
          className="btn-primary"
        >
          <ArrowLeft size={18} />
          Back to Announcements
        </Link>

        <Link
          to="/dashboard"
          className="btn-secondary"
        >
          <LayoutDashboard size={18} />
          Return to Dashboard
        </Link>

      </section>

      {/* Academic Prototype Notice */}

      <div className="announcement-detail-disclaimer">

        <ShieldCheck size={23} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            This announcement, including its dates,
            schedules, activities, and office
            information, is fictional and intended
            for academic demonstration only.
            It is not an official public announcement.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AnnouncementDetails;