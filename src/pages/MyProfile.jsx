import { Link } from "react-router-dom";

import {
  UserRound,
  ShieldCheck,
  MapPin,
  Mail,
  CreditCard,
  Landmark,
  BadgeCheck,
  ClipboardList,
  MessageSquare,
  FileText,
  CircleHelp,
  ArrowRight,
  Info,
  LockKeyhole,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";

import { resident } from "../data/residentData";

import "../styles/MyProfile.css";

/* Resident Quick Access */

const profileQuickLinks = [
  {
    id: 1,
    title: "Document Services",
    description: "Explore available barangay documents.",
    icon: FileText,
    path: "/services",
    color: "green",
  },
  {
    id: 2,
    title: "My Requests",
    description: "View your document request history.",
    icon: ClipboardList,
    path: "/requests",
    color: "blue",
  },
  {
    id: 3,
    title: "Community Concerns",
    description: "Report and track community concerns.",
    icon: MessageSquare,
    path: "/concerns",
    color: "amber",
  },
  {
    id: 4,
    title: "Help & Support",
    description: "Find answers and resident guidance.",
    icon: CircleHelp,
    path: "/help",
    color: "purple",
  },
];

function MyProfile() {
  return (
    <div className="my-profile-page">

      {/* Back Navigation */}

      <Link
        to="/dashboard"
        className="profile-back-link"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      {/* Page Heading */}

      <div className="profile-page-heading">

        <span>RESIDENT ACCOUNT</span>

        <h1>My Profile</h1>

        <p>
          View your fictional resident information,
          residency details, and account overview.
        </p>

      </div>

      {/* Profile Banner */}

      <section className="profile-banner">

        <div
          className="profile-banner-decoration"
          aria-hidden="true"
        >
          <UserRound
            size={300}
            strokeWidth={0.7}
          />
        </div>

        <div className="profile-banner-avatar">

          {resident.initials}

          <div className="profile-avatar-badge">
            <ShieldCheck size={20} />
          </div>

        </div>

        <div className="profile-banner-content">

          <span className="profile-banner-label">
            BARANGAYCONNECT RESIDENT
          </span>

          <h2>{resident.fullName}</h2>

          <p>
            <MapPin size={17} />
            {resident.barangay}
          </p>

          <div className="profile-banner-badges">

            <span>
              <CreditCard size={15} />
              {resident.id}
            </span>

            <span>
              <ShieldCheck size={15} />
              {resident.accountStatus}
            </span>

          </div>

        </div>

        <div className="profile-banner-emblem">

          <Landmark
            size={60}
            strokeWidth={1.5}
          />

          <span>RESIDENT PORTAL</span>

        </div>

      </section>

      {/* Account Notice */}

      <div className="profile-readonly-notice">

        <LockKeyhole size={23} />

        <div>

          <strong>Read-Only Demonstration Profile</strong>

          <p>
            This profile displays fictional resident
            information for academic purposes.
            Account editing is not available in
            this UI prototype.
          </p>

        </div>

      </div>

      {/* Main Profile Layout */}

      <div className="profile-main-layout">

        <div className="profile-main-column">

          {/* Personal Information */}

          <section className="profile-card">

            <div className="profile-card-heading">

              <div className="profile-card-icon">
                <UserRound size={24} />
              </div>

              <div>

                <h2>Personal Information</h2>

                <p>
                  Basic fictional resident details.
                </p>

              </div>

            </div>

            <div className="profile-information-grid">

              <div className="profile-information-field">

                <span>First Name</span>

                <strong>{resident.firstName}</strong>

              </div>

              <div className="profile-information-field">

                <span>Last Name</span>

                <strong>{resident.lastName}</strong>

              </div>

              <div className="profile-information-field">

                <span>
                  <UserRound size={15} />
                  Full Name
                </span>

                <strong>{resident.fullName}</strong>

              </div>

              <div className="profile-information-field">

                <span>
                  <CreditCard size={15} />
                  Resident ID
                </span>

                <strong>{resident.id}</strong>

              </div>

              <div className="profile-information-field profile-field-full">

                <span>
                  <Mail size={15} />
                  Email Address
                </span>

                <strong>{resident.email}</strong>

              </div>

            </div>

          </section>

          {/* Residency Information */}

          <section className="profile-card">

            <div className="profile-card-heading">

              <div className="profile-card-icon">
                <MapPin size={24} />
              </div>

              <div>

                <h2>Residency Information</h2>

                <p>
                  Registered fictional community details.
                </p>

              </div>

            </div>

            <div className="profile-residency-highlight">

              <div className="profile-residency-icon">
                <Landmark size={32} />
              </div>

              <div>

                <span>REGISTERED BARANGAY</span>

                <h3>{resident.barangay}</h3>

                <p>Fictional community registration</p>

              </div>

            </div>

            <div className="profile-information-grid">

              <div className="profile-information-field">

                <span>Barangay</span>

                <strong>{resident.barangay}</strong>

              </div>

              <div className="profile-information-field">

                <span>Registration Reference</span>

                <strong>{resident.id}</strong>

              </div>

              <div className="profile-information-field profile-field-full">

                <span>
                  <MapPin size={15} />
                  Registered Address
                </span>

                <strong>{resident.address}</strong>

              </div>

            </div>

          </section>

        </div>

        {/* Profile Sidebar */}

        <aside className="profile-sidebar">

          {/* Account Information */}

          <section className="profile-card">

            <div className="profile-card-heading">

              <div className="profile-card-icon">
                <ShieldCheck size={24} />
              </div>

              <div>

                <h2>Account Information</h2>

                <p>Resident account overview.</p>

              </div>

            </div>

            <div className="profile-account-status">

              <BadgeCheck size={32} />

              <h3>{resident.accountStatus}</h3>

              <p>
                Available for academic demonstration.
              </p>

            </div>

            <div className="profile-account-fields">

              <div>

                <span>Account Type</span>

                <strong>{resident.accountType}</strong>

              </div>

              <div>

                <span>Account Reference</span>

                <strong>{resident.id}</strong>

              </div>

              <div>

                <span>Access Level</span>

                <strong>Resident Portal</strong>

              </div>

              <div>

                <span>Account Environment</span>

                <strong>UI Prototype</strong>

              </div>

              <div>

                <span>Profile Access</span>

                <strong>Read-Only</strong>

              </div>

            </div>

          </section>

          {/* Privacy and Security */}

          <section className="profile-privacy-card">

            <div className="profile-privacy-icon">
              <LockKeyhole size={27} />
            </div>

            <h3>Privacy & Security</h3>

            <p>
              BarangayConnect uses fictional sample
              information for demonstration purposes.
              No real personal information or
              authentication credentials are stored.
            </p>

            <Link
              to="/help"
              className="profile-privacy-link"
            >
              Learn more
              <ArrowRight size={16} />
            </Link>

          </section>

        </aside>

      </div>

      {/* Quick Access */}

      <section className="profile-quick-access">

        <div className="profile-section-heading">

          <h2>Quick Access</h2>

          <p>
            Easily navigate to your resident services.
          </p>

        </div>

        <div className="profile-quick-grid">

          {profileQuickLinks.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                key={item.id}
                to={item.path}
                className="profile-quick-card"
              >

                <div
                  className={`profile-quick-icon ${item.color}`}
                >
                  <Icon size={25} />
                </div>

                <div className="profile-quick-content">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

                <ArrowRight
                  size={19}
                  className="profile-quick-arrow"
                />

              </Link>
            );
          })}

        </div>

      </section>

      {/* Academic Prototype Notice */}

      <div className="profile-academic-notice">

        <Info size={23} />

        <div>

          <strong>Academic UI Prototype</strong>

          <p>
            All resident names, addresses, account
            references, and contact information
            displayed on this page are fictional.
            This portal is not connected to an
            actual barangay registration system
            or resident database.
          </p>

        </div>

      </div>

      {/* Navigation Actions */}

      <div className="profile-page-actions">

        <Link
          to="/dashboard"
          className="btn-primary"
        >
          <LayoutDashboard size={19} />
          Return to Dashboard
        </Link>

        <Link
          to="/help"
          className="btn-secondary"
        >
          <CircleHelp size={19} />
          Help & Support
        </Link>

      </div>

    </div>
  );
}

export default MyProfile;