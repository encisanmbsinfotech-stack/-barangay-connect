import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Landmark,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  UserRound,
  LockKeyhole,
  FileText,
  ClipboardCheck,
  Megaphone,
  ShieldCheck,
  Info,
} from "lucide-react";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [residentId, setResidentId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function fillDemoAccount() {
    setResidentId("RES-DEMO-001");
    setPassword("Demo1234");
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Simulated navigation only.
    // No actual authentication or data storage.
    navigate("/dashboard");
  }

  return (
    <main className="login-page">

      {/* Left Branding Panel */}

      <section className="login-brand-panel">

        <div className="login-decoration">
          <Landmark size={350} strokeWidth={0.8} />
        </div>

        <div className="login-brand-content">

          <Link to="/" className="login-brand">
            <div className="login-brand-icon">
              <Landmark size={30} />
            </div>

            <div>
              <span className="login-brand-name">
                BarangayConnect
              </span>

              <span className="login-brand-subtitle">
                Resident Services Portal
              </span>
            </div>
          </Link>

          <div className="login-welcome">

            <span className="login-brand-badge">
              <ShieldCheck size={16} />
              Resident Services Portal
            </span>

            <h1>
              Your Community.
              <br />
              Your Services.
              <br />
              <span>One Connection.</span>
            </h1>

            <p>
              Access essential barangay services through
              a convenient and resident-focused digital portal.
            </p>

            <div className="login-benefits">

              <div className="login-benefit">
                <div className="login-benefit-icon">
                  <FileText size={23} />
                </div>

                <div>
                  <h3>Request Documents</h3>
                  <p>Access essential barangay certificates.</p>
                </div>
              </div>

              <div className="login-benefit">
                <div className="login-benefit-icon">
                  <ClipboardCheck size={23} />
                </div>

                <div>
                  <h3>Track Your Requests</h3>
                  <p>Monitor your application status.</p>
                </div>
              </div>

              <div className="login-benefit">
                <div className="login-benefit-icon">
                  <Megaphone size={23} />
                </div>

                <div>
                  <h3>Stay Connected</h3>
                  <p>Keep up with community announcements.</p>
                </div>
              </div>

            </div>

          </div>

          <div className="login-brand-footer">
            <Info size={16} />
            Academic UI Prototype — For Educational Use Only
          </div>

        </div>

      </section>

      {/* Right Login Panel */}

      <section className="login-form-panel">

        <div className="login-form-container">

          <Link to="/" className="login-back-link">
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="login-form-heading">

            <div className="login-user-icon">
              <UserRound size={30} />
            </div>

            <h2>Welcome Back!</h2>

            <p>
              Sign in to access your resident services portal.
            </p>

          </div>

          {/* Demo Account */}

          <div className="demo-account">

            <div className="demo-account-heading">
              <Info size={18} />
              <strong>Demo Resident Account</strong>
            </div>

            <p>
              Use the fictional credentials below to explore
              this academic prototype.
            </p>

            <div className="demo-credentials">
              <span>
                Resident ID: <strong>RES-DEMO-001</strong>
              </span>

              <span>
                Password: <strong>Demo1234</strong>
              </span>
            </div>

            <button
              type="button"
              className="demo-fill-button"
              onClick={fillDemoAccount}
            >
              Use Demo Account
            </button>

          </div>

          {/* Login Form */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
            autoComplete="off"
          >

            <div className="login-field">

              <label htmlFor="residentId">
                Resident ID
              </label>

              <div className="login-input-wrapper">

                <UserRound size={19} />

                <input
                  type="text"
                  id="residentId"
                  placeholder="Enter demo resident ID"
                  value={residentId}
                  onChange={(event) =>
                    setResidentId(event.target.value)
                  }
                  required
                />

              </div>

            </div>

            <div className="login-field">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">

                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter demo password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            <button
              type="submit"
              className="login-submit-button"
            >
              Sign In
              <ArrowRight size={20} />
            </button>

          </form>

          {/* Prototype Notice */}

          <div className="login-prototype-notice">
            <ShieldCheck size={19} />

            <p>
              This is a simulated login. Do not enter real
              personal information or passwords.
              No credentials are verified or stored.
            </p>
          </div>

          <div className="login-copyright">
            © {new Date().getFullYear()} BarangayConnect.
            Academic Project.
          </div>

        </div>

      </section>

    </main>
  );
}

export default Login;