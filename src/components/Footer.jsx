import { Link } from "react-router-dom";
import {
  Landmark,
  MapPin,
  Mail,
  Clock,
  ArrowUp,
  Info,
} from "lucide-react";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">

        <div className="footer-grid">

          {/* Column 1 - Branding */}

          <div className="footer-about">

            <Link to="/" className="footer-brand">

              <div className="footer-brand-icon">
                <Landmark size={26} />
              </div>

              <div>
                <span className="footer-brand-name">
                  BarangayConnect
                </span>

                <span className="footer-brand-subtitle">
                  Resident Services Portal
                </span>
              </div>

            </Link>

            <p>
              Bringing barangay services closer to every
              resident through a convenient, accessible,
              and community-centered digital portal.
            </p>

            <span className="footer-prototype-badge">
              <Info size={14} />
              Academic UI Prototype
            </span>

          </div>

          {/* Column 2 - Quick Links */}

          <div className="footer-column">

            <h3>Quick Links</h3>

            <a href="/">Home</a>
            <a href="/#services">Our Services</a>
            <a href="/#how-it-works">How It Works</a>
            <a href="/#announcements">Announcements</a>

            <Link to="/login">
              Resident Login
            </Link>

          </div>

          {/* Column 3 - Resident Services */}

          <div className="footer-column">

            <h3>Resident Services</h3>

            <Link to="/login">
              Barangay Clearance
            </Link>

            <Link to="/login">
              Certificate of Residency
            </Link>

            <Link to="/login">
              Certificate of Indigency
            </Link>

            <Link to="/login">
              Request Tracking
            </Link>

            <Link to="/login">
              Community Concerns
            </Link>

          </div>

          {/* Column 4 - Contact Information */}

          <div className="footer-column">

            <h3>Office Information</h3>

            <div className="footer-contact-item">
              <MapPin size={18} />

              <span>
                Barangay Malaya Community Center
                <br />
                Sample Location, Philippines
              </span>
            </div>

            <div className="footer-contact-item">
              <Mail size={18} />

              <span>
                barangay@example.com
              </span>
            </div>

            <div className="footer-contact-item">
              <Clock size={18} />

              <span>
                Monday – Friday
                <br />
                8:00 AM – 5:00 PM
              </span>
            </div>

            <span className="footer-sample-label">
              Fictional office information
            </span>

          </div>

        </div>

        {/* Prototype Disclaimer */}

        <div className="footer-disclaimer">

          <Info size={19} />

          <p>
            BarangayConnect is an academic UI prototype
            developed for educational purposes only.
            All records, announcements, transactions,
            and office information are fictional or
            simulated. This is not an official government
            website.
          </p>

        </div>

        {/* Bottom Footer */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} BarangayConnect.
            Academic Project.
          </p>

          <button
            type="button"
            className="back-to-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            Back to Top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;