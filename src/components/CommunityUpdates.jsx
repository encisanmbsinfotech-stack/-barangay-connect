import { Link } from "react-router-dom";
import {
  Megaphone,
  Leaf,
  HeartPulse,
  Clock,
  CalendarDays,
  Landmark,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  CircleHelp,
  Info,
} from "lucide-react";

import {
  getLatestAnnouncements,
  formatAnnouncementDate,
  barangayOffice,
} from "../data/announcementData";

import "../styles/CommunityUpdates.css";

/* Announcement Icons */

const announcementIcons = {
  leaf: Leaf,
  health: HeartPulse,
  clock: Clock,
};

/* Format Announcement Dates */

function CommunityUpdates() {
  const latestAnnouncements =
  getLatestAnnouncements(3);

  return (
    <section className="dashboard-community">

      {/* Section Heading */}

      <div className="community-section-heading">

        <h2>Community Updates</h2>

        <p>
          Stay informed and connected with your barangay.
        </p>

      </div>

      <div className="community-panels">

        {/* Latest Announcements Panel */}

        <article className="community-panel">

          <div className="community-panel-header">

            <div className="community-panel-title">

              <div className="community-header-icon green">
                <Megaphone size={22} />
              </div>

              <div>
                <h3>Latest Announcements</h3>
                <p>News and community advisories</p>
              </div>

            </div>

          </div>

          <div className="community-announcement-list">

            {latestAnnouncements.map((announcement) => {
              const Icon =
                announcementIcons[announcement.icon] ||
                Megaphone;

              return (
                <Link
                  key={announcement.id}
                  to={`/announcements?announcement=${announcement.id}`}
                  className="community-announcement-item"
                >

                  <div
                    className={`community-announcement-icon ${announcement.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <div className="community-announcement-content">

                    <span
                      className={`community-category ${announcement.color}`}
                    >
                      {announcement.category}
                    </span>

                    <h4>{announcement.title}</h4>

                    <div className="community-announcement-date">
                      <CalendarDays size={13} />
                      {formatAnnouncementDate(announcement.date,"short")}
                    </div>

                  </div>

                  <ArrowRight
                    size={17}
                    className="community-announcement-arrow"
                    aria-hidden="true"
                  />

                </Link>
              );
            })}

          </div>

          <div className="community-panel-footer">

            <Link
              to="/announcements"
              className="community-view-link"
            >
              View All Announcements
              <ArrowRight size={16} />
            </Link>

          </div>

        </article>

        {/* Barangay Office Information Panel */}

        <article className="community-panel">

          <div className="community-panel-header">

            <div className="community-panel-title">

              <div className="community-header-icon blue">
                <Landmark size={22} />
              </div>

              <div>
                <h3>Barangay Office Information</h3>
                <p>Your local community service center</p>
              </div>

            </div>

          </div>

          <div className="community-office-content">

            {/* Barangay Identity */}

            <div className="community-office-banner">

              <Landmark
                size={44}
                strokeWidth={1.5}
              />

              <div>
                <h3>{barangayOffice.name}</h3>
                <p>Resident Services Office</p>
              </div>

            </div>

            {/* Address */}

            <div className="community-office-row">

              <div className="community-office-icon">
                <MapPin size={18} />
              </div>

              <div>
                <h4>Office Address</h4>
                <p>{barangayOffice.office}</p>
                <p>{barangayOffice.address}</p>
              </div>

            </div>

            {/* Office Hours */}

            <div className="community-office-row">

              <div className="community-office-icon">
                <Clock size={18} />
              </div>

              <div>
                <h4>Office Hours</h4>
                <p>{barangayOffice.officeDays}</p>
                <p>{barangayOffice.officeHours}</p>
              </div>

            </div>

            {/* Email */}

            <div className="community-office-row">

              <div className="community-office-icon">
                <Mail size={18} />
              </div>

              <div>
                <h4>Email Address</h4>
                <p>{barangayOffice.email}</p>
              </div>

            </div>

            {/* Contact Number */}

            <div className="community-office-row">

              <div className="community-office-icon">
                <Phone size={18} />
              </div>

              <div>
                <h4>Contact Number</h4>
                <p>{barangayOffice.contactNumber}</p>
              </div>

            </div>

          </div>

          <div className="community-panel-footer">

            <Link
              to="/help"
              className="community-view-link"
            >
              <CircleHelp size={17} />
              Help & Support
              <ArrowRight size={16} />
            </Link>

          </div>

        </article>

      </div>

      {/* Academic Prototype Notice */}

      <div className="dashboard-prototype-notice">

        <Info size={20} />

        <div>
          <strong>Academic UI Prototype</strong>

          <p>
            BarangayConnect is a demonstration project.
            All resident information, document requests,
            announcements, and office details are
            fictional and intended for academic purposes only.
          </p>
        </div>

      </div>

    </section>
  );
}

export default CommunityUpdates;