import { Link } from "react-router-dom";
import { ArrowRight, Landmark } from "lucide-react";

import "../styles/CallToAction.css";

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container">

        <div className="cta-card">

          <div className="cta-decoration">
            <Landmark size={240} strokeWidth={1} />
          </div>

          <div className="cta-content">

            <span className="cta-label">
              YOUR COMMUNITY, CONNECTED
            </span>

            <h2>
              Your Barangay.
              <br />
              Your Services. One Portal.
            </h2>

            <p>
              Experience a simpler and more convenient way
              to access barangay services. Get started with
              BarangayConnect today.
            </p>

            <Link to="/login" className="cta-button">
              Access Resident Portal
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CallToAction;