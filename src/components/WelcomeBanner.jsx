import { Link } from "react-router-dom";
import {
  Landmark,
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
} from "lucide-react";

import { resident } from "../data/residentData";
import "../styles/WelcomeBanner.css";

function WelcomeBanner() {
  const currentDate = new Date().toLocaleDateString(
    "en-PH",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 18
      ? "Good afternoon"
      : "Good evening";

  return (
    <section className="dashboard-welcome">

      {/* Decorative Elements */}

      <div
        className="welcome-decoration"
        aria-hidden="true"
      >
        <Landmark size={240} strokeWidth={0.9} />
      </div>

      {/* Welcome Content */}

      <div className="welcome-content">

        <div className="welcome-label">
          <Sparkles size={15} />
          YOUR RESIDENT PORTAL
        </div>

        <h1>
          {greeting}, {resident.fullName}!
        </h1>

        <p>
          Welcome to BarangayConnect. Access barangay
          services, manage your document requests,
          and stay connected with your community.
        </p>

        <div className="welcome-meta">

          <span>
            <CalendarDays size={16} />
            {currentDate}
          </span>

          <span>
            <MapPin size={16} />
            {resident.barangay}
          </span>

        </div>

        <Link
          to="/services"
          className="welcome-button"
        >
          Request a Document
          <ArrowRight size={18} />
        </Link>

      </div>

    </section>
  );
}

export default WelcomeBanner;