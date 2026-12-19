import { NavLink, Link } from "react-router-dom";
import { resident } from "../data/residentData";
import {
  Landmark,
  LayoutDashboard,
  FileText,
  ClipboardList,
  MessageSquare,
  Megaphone,
  UserRound,
  CircleHelp,
  LogOut,
  X,
} from "lucide-react";

import "../styles/Sidebar.css";

const navigationGroups = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "RESIDENT SERVICES",
    items: [
      {
        title: "Document Services",
        path: "/services",
        icon: FileText,
      },
      {
        title: "My Requests",
        path: "/requests",
        icon: ClipboardList,
      },
      {
        title: "Community Concerns",
        path: "/concerns",
        icon: MessageSquare,
      },
    ],
  },
  {
    label: "COMMUNITY",
    items: [
      {
        title: "Announcements",
        path: "/announcements",
        icon: Megaphone,
      },
    ],
  },
  {
    label: "ACCOUNT",
    items: [
      {
        title: "My Profile",
        path: "/profile",
        icon: UserRound,
      },
      {
        title: "Help & Support",
        path: "/help",
        icon: CircleHelp,
      },
    ],
  },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`resident-sidebar ${
          isOpen ? "sidebar-open" : ""
        }`}
      >

        {/* Sidebar Branding */}

        <div className="sidebar-brand">

          <Link
            to="/dashboard"
            className="sidebar-brand-link"
            onClick={onClose}
          >
            <div className="sidebar-brand-icon">
              <Landmark size={26} />
            </div>

            <div>
              <span className="sidebar-brand-name">
                BarangayConnect
              </span>

              <span className="sidebar-brand-subtitle">
                Resident Portal
              </span>
            </div>
          </Link>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>

        </div>

        {/* Resident Profile */}

        <div className="sidebar-profile">

          <div className="sidebar-avatar">
            DR
          </div>

          <div className="sidebar-profile-info">
            <h3>{resident.fullName}</h3>
            <p>RES-DEMO-001</p>
          </div>

          <span
            className="sidebar-status"
            title="Demo account"
          />

        </div>

        {/* Navigation Groups */}

        <nav
          className="sidebar-navigation"
          aria-label="Resident navigation"
        >

          {navigationGroups.map((group) => (
            <div
              className="sidebar-group"
              key={group.label}
            >

              <p className="sidebar-group-label">
                {group.label}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <Icon size={20} />

                    <span>{item.title}</span>
                  </NavLink>
                );
              })}

            </div>
          ))}

        </nav>

        {/* Sidebar Footer */}

        <div className="sidebar-footer">

          <Link
            to="/login"
            className="sidebar-logout"
            onClick={onClose}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </Link>

          <div className="sidebar-version">
            <span>BarangayConnect v1.0</span>
            <span>Academic UI Prototype</span>
          </div>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;