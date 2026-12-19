import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Megaphone,
  MessageSquare,
  Landmark,
} from "lucide-react";

import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">

        {/* Left Section */}
        <div className="hero-content">

          <div className="hero-badge">
            <Landmark size={16} />
            Digital Barangay Services
          </div>

          <h1>
            Barangay Services,
            <span> Closer to You.</span>
          </h1>

          <p className="hero-description">
            Access essential barangay services, request documents,
            track your applications, and stay connected with your
            community — all in one convenient online portal.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="hero-primary-btn">
              Get Started
              <ArrowRight size={20} />
            </Link>

            <a href="#services" className="hero-secondary-btn">
              Explore Services
            </a>
          </div>

          <div className="hero-benefits">
            <span>
              <CheckCircle2 size={17} />
              Easy to Use
            </span>

            <span>
              <CheckCircle2 size={17} />
              Convenient Access
            </span>

            <span>
              <CheckCircle2 size={17} />
              Resident-Focused
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="hero-visual">

          <div className="hero-service-card">

            <div className="hero-card-header">
              <div className="hero-card-logo">
                <Landmark size={26} />
              </div>

              <div>
                <h3>BarangayConnect</h3>
                <p>Your Community, Connected.</p>
              </div>
            </div>

            <div className="hero-card-divider"></div>

            <div className="hero-service-item">
              <div className="hero-service-icon green">
                <FileText size={23} />
              </div>

              <div>
                <h4>Document Requests</h4>
                <p>Request barangay certificates</p>
              </div>

              <ArrowRight size={18} />
            </div>

            <div className="hero-service-item">
              <div className="hero-service-icon blue">
                <Clock size={23} />
              </div>

              <div>
                <h4>Track Applications</h4>
                <p>View sample request statuses</p>
              </div>

              <ArrowRight size={18} />
            </div>

            <div className="hero-service-item">
              <div className="hero-service-icon orange">
                <Megaphone size={23} />
              </div>

              <div>
                <h4>Announcements</h4>
                <p>Stay informed and updated</p>
              </div>

              <ArrowRight size={18} />
            </div>

            <div className="hero-service-item">
              <div className="hero-service-icon purple">
                <MessageSquare size={23} />
              </div>

              <div>
                <h4>Community Concerns</h4>
                <p>Share feedback and concerns</p>
              </div>

              <ArrowRight size={18} />
            </div>

            <div className="hero-card-footer">
              <ShieldCheck size={19} />
              Designed for Barangay Residents
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;