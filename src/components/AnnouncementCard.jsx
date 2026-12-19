import { Link } from "react-router-dom";

import {
  Leaf,
  HeartPulse,
  Clock,
  CalendarDays,
  ArrowRight,
  Megaphone,
} from "lucide-react";

import "../styles/AnnouncementCard.css";

import {
  formatAnnouncementDate,
} from "../data/announcementData";

/* Announcement Visual Configuration */

const announcementIcons = {
  leaf: Leaf,
  health: HeartPulse,
  clock: Clock,
};

/* Format Announcement Date */

function AnnouncementCard({ announcement }) {
  const Icon =
    announcementIcons[announcement.icon] ||
    Megaphone;

  return (
    <article className="announcement-post-card">

      {/* Announcement Visual */}

      <div
        className={`announcement-post-visual ${announcement.color}`}
      >

        <div
          className="announcement-post-decoration"
          aria-hidden="true"
        >
          <Icon
            size={160}
            strokeWidth={0.8}
          />
        </div>

        <span className="announcement-post-category">
          {announcement.category}
        </span>

        <div className="announcement-post-main-icon">
          <Icon size={42} strokeWidth={1.7} />
        </div>

      </div>

      {/* Announcement Content */}

      <div className="announcement-post-content">

        <div className="announcement-post-date">

          <CalendarDays size={15} />

          <time dateTime={announcement.date}>
            {formatAnnouncementDate(announcement.date)}
          </time>

        </div>

        <h3>{announcement.title}</h3>

        <p>{announcement.description}</p>

        {/* Card Footer */}

        <div className="announcement-post-footer">

          <span className="announcement-post-source">
            Barangay Malaya
          </span>

          <Link
            to={`/announcements?announcement=${announcement.id}`}
            className="announcement-post-link"
            aria-label={`Read more about ${announcement.title}`}
          >
            Read More
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </article>
  );
}

export default AnnouncementCard;