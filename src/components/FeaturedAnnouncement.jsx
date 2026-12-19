import { Link } from "react-router-dom";

import {
  Megaphone,
  CalendarDays,
  ArrowRight,
  Pin,
} from "lucide-react";

import "../styles/FeaturedAnnouncement.css";

import {
  formatAnnouncementDate,
} from "../data/announcementData";

function FeaturedAnnouncement({ announcement }) {
  if (!announcement) {
    return null;
  }

  const formattedDate =
  formatAnnouncementDate(announcement.date);

  return (
    <section className="featured-advisory">

      {/* Decorative Background */}

      <div
        className="featured-advisory-decoration"
        aria-hidden="true"
      >
        <Megaphone
          size={220}
          strokeWidth={0.8}
        />
      </div>

      {/* Featured Icon */}

      <div className="featured-advisory-icon">
        <Megaphone size={36} />
      </div>

      {/* Featured Content */}

      <div className="featured-advisory-content">

        <div className="featured-advisory-badges">

          <span className="featured-advisory-label">
            <Pin size={13} />
            FEATURED ADVISORY
          </span>

          <span className="featured-advisory-category">
            {announcement.category}
          </span>

        </div>

        <h2>{announcement.title}</h2>

        <p>{announcement.description}</p>

        <div className="featured-advisory-date">

          <CalendarDays size={16} />

          <time dateTime={announcement.date}>
            Published {formattedDate}
          </time>

        </div>

        <Link
          to={`/announcements?announcement=${announcement.id}`}
          className="featured-advisory-button"
        >
          Read Full Advisory
          <ArrowRight size={17} />
        </Link>

      </div>

    </section>
  );
}

export default FeaturedAnnouncement;