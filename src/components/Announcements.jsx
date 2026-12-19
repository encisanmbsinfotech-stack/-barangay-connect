import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Megaphone,
  Leaf,
  HeartPulse,
  Clock,
  CalendarDays,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";

import {
  getLatestAnnouncements,
  formatAnnouncementDate,
  barangayOffice,
} from "../data/announcementData";

import "../styles/Announcements.css";

/* Announcement Icon Configuration */

const announcementIcons = {
  leaf: Leaf,
  health: HeartPulse,
  clock: Clock,
};

function Announcements() {
  const [expandedId, setExpandedId] =
    useState(null);

  const latestAnnouncements =
    getLatestAnnouncements(3);

  /* Expand or Collapse Announcement */

  function toggleAnnouncement(id) {
    setExpandedId((currentId) =>
      currentId === id ? null : id
    );
  }

  return (
    <section
      id="announcements"
      className="public-announcements-section"
    >

      <div className="container">

        {/* Section Heading */}

        <div className="public-announcements-heading">

          <span className="public-announcements-label">
            <Megaphone size={16} />
            COMMUNITY UPDATES
          </span>

          <h2>Latest Barangay Announcements</h2>

          <p>
            Stay informed about community events,
            public advisories, and important
            barangay information.
          </p>

        </div>

        {/* Announcement Cards */}

        <div className="public-announcements-grid">

          {latestAnnouncements.map((announcement) => {
            const Icon =
              announcementIcons[announcement.icon] ||
              Megaphone;

            const isExpanded =
              expandedId === announcement.id;

            return (
              <article
                key={announcement.id}
                className="public-announcement-card"
              >

                {/* Announcement Visual */}

                <div
                  className={`public-announcement-visual ${announcement.color}`}
                >

                  <div
                    className="public-announcement-decoration"
                    aria-hidden="true"
                  >
                    <Icon
                      size={170}
                      strokeWidth={0.8}
                    />
                  </div>

                  <span className="public-announcement-category">
                    {announcement.category}
                  </span>

                  <div className="public-announcement-icon">
                    <Icon size={35} />
                  </div>

                </div>

                {/* Announcement Content */}

                <div className="public-announcement-content">

                  <div className="public-announcement-date">

                    <CalendarDays size={15} />

                    <time dateTime={announcement.date}>
                      {formatAnnouncementDate(
                        announcement.date
                      )}
                    </time>

                  </div>

                  <h3>{announcement.title}</h3>

                  <p>{announcement.description}</p>

                  {/* Expandable Announcement Details */}

                  {isExpanded && (

                    <div
                      id={`public-announcement-details-${announcement.id}`}
                      className="public-announcement-expanded"
                    >

                      <strong>
                        Announcement Details
                      </strong>

                      <p>
                        {announcement.details ||
                          "No additional sample information is available."}
                      </p>

                      <span>
                        Published by {barangayOffice.name}
                      </span>

                    </div>

                  )}

                  {/* Announcement Actions */}

                  <div className="public-announcement-actions">

                    <button
                      type="button"
                      className="public-announcement-toggle"
                      onClick={() =>
                        toggleAnnouncement(
                          announcement.id
                        )
                      }
                      aria-expanded={isExpanded}
                      aria-controls={
                        isExpanded
                          ? `public-announcement-details-${announcement.id}`
                          : undefined
                      }
                    >

                      {isExpanded ? (
                        <>
                          Show Less
                          <ChevronUp size={17} />
                        </>
                      ) : (
                        <>
                          Read More
                          <ChevronDown size={17} />
                        </>
                      )}

                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* View Resident Portal */}

        <div className="public-announcements-footer">

          <Link
            to="/login"
            className="btn-primary"
          >
            Explore Resident Portal
            <ArrowRight size={18} />
          </Link>

          <p>
            Access the demo resident portal to
            explore all announcement features.
          </p>

        </div>

        {/* Academic Prototype Notice */}

        <div className="public-announcements-notice">

          <Info size={19} />

          <p>
            All displayed announcements are
            fictional and provided for academic
            demonstration purposes only.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Announcements;