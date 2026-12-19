import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  Bell,
  ChevronDown,
  ChevronRight,
  CalendarDays,
  UserRound,
  CircleHelp,
  LogOut,
  FileText,
  Megaphone,
  CheckCircle2,
  CheckCheck,
} from "lucide-react";

import "../styles/Topbar.css";
import { resident } from "../data/residentData";

/* Page Titles */

const pageTitles = {
  "/dashboard": "Dashboard",
  "/services": "Document Services",
  "/requests": "My Requests",
  "/concerns": "Community Concerns",
  "/concerns/submit": "Submit a Concern",
  "/concerns/history": "My Concern History",
  "/announcements": "Announcements",
  "/profile": "My Profile",
  "/help": "Help & Support",
};

/* Fictional Sample Notifications */

const initialNotifications = [
  {
    id: 1,
    icon: FileText,
    color: "green",
    title: "Document Request Update",
    message:
      "Your sample barangay clearance request is pending review.",
    time: "2 hours ago",
    unread: true,
    link: "/requests",
  },
  {
    id: 2,
    icon: Megaphone,
    color: "blue",
    title: "New Community Announcement",
    message:
      "A sample community clean-up drive has been announced.",
    time: "5 hours ago",
    unread: true,
    link: "/announcements",
  },
  {
    id: 3,
    icon: CheckCircle2,
    color: "orange",
    title: "Welcome to BarangayConnect",
    message:
      "Explore the features of your demo resident portal.",
    time: "1 day ago",
    unread: false,
    link: "/dashboard",
  },
];

function Topbar({ onMenuClick, sidebarOpen }) {
  const location = useLocation();

  const [activeDropdown, setActiveDropdown] =
    useState(null);

  const [notifications, setNotifications] =
    useState(initialNotifications);

  const dropdownRef = useRef(null);

  const pageTitle = location.pathname.startsWith(
  "/services/request/"
)
  ? "Document Request Form"
  : pageTitles[location.pathname] || "Resident Portal";

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const currentDate = new Date().toLocaleDateString(
    "en-PH",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  /* Toggle Dropdowns */

  function toggleDropdown(dropdown) {
    setActiveDropdown((current) =>
      current === dropdown ? null : dropdown
    );
  }

  /* Simulated Notification Interaction */

  function markAllAsRead() {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  }

  function openNotification(id) {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );

    setActiveDropdown(null);
  }

  /* Close Dropdown When Clicking Outside */

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <header className="dashboard-topbar">

      {/* Left Section */}

      <div className="topbar-left">

        <button
          type="button"
          className="topbar-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-expanded={sidebarOpen}
        >
          <Menu size={24} />
        </button>

        <div className="topbar-page-info">

          <h2>{pageTitle}</h2>

          <div className="topbar-breadcrumb">

            <Link to="/dashboard">
              Resident Portal
            </Link>

            <ChevronRight size={13} />

            <span>{pageTitle}</span>

          </div>

        </div>

      </div>

      {/* Right Section */}

      <div
        className="topbar-right"
        ref={dropdownRef}
      >

        {/* Current Date */}

        <div className="topbar-date">
          <CalendarDays size={17} />
          <span>{currentDate}</span>
        </div>

        {/* Demo Mode */}

        <span className="topbar-demo-badge">
          Demo Mode
        </span>

        {/* Notifications */}

        <div className="topbar-dropdown-wrapper">

          <button
            type="button"
            className={`topbar-icon-button ${
              activeDropdown === "notifications"
                ? "topbar-button-active"
                : ""
            }`}
            onClick={() =>
              toggleDropdown("notifications")
            }
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={
              activeDropdown === "notifications"
            }
          >
            <Bell size={21} />

            {unreadCount > 0 && (
              <span className="notification-count">
                {unreadCount}
              </span>
            )}

          </button>

          {activeDropdown === "notifications" && (
            <div className="notification-dropdown">

              <div className="notification-header">

                <div>
                  <h3>Notifications</h3>
                  <p>{unreadCount} unread notifications</p>
                </div>

                <button
                  type="button"
                  className="mark-read-button"
                  onClick={markAllAsRead}
                  title="Mark all as read"
                  aria-label="Mark all as read"
                >
                  <CheckCheck size={20} />
                </button>

              </div>

              <div className="notification-list">

                {notifications.map((notification) => {
                  const Icon = notification.icon;

                  return (
                    <Link
                      key={notification.id}
                      to={notification.link}
                      className={`notification-item ${
                        notification.unread
                          ? "notification-unread"
                          : ""
                      }`}
                      onClick={() =>
                        openNotification(notification.id)
                      }
                    >

                      <div
                        className={`notification-icon ${notification.color}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="notification-content">

                        <h4>{notification.title}</h4>

                        <p>{notification.message}</p>

                        <span>{notification.time}</span>

                      </div>

                      {notification.unread && (
                        <span className="unread-dot" />
                      )}

                    </Link>
                  );
                })}

              </div>

              <div className="notification-footer">
                Sample notifications — Demo Mode
              </div>

            </div>
          )}

        </div>

        <div className="topbar-divider" />

        {/* Resident Profile */}

        <div className="topbar-dropdown-wrapper">

          <button
            type="button"
            className="topbar-profile-button"
            onClick={() => toggleDropdown("profile")}
            aria-label="Open resident profile menu"
            aria-expanded={
              activeDropdown === "profile"
            }
          >

            <div className="topbar-avatar">
              DR
            </div>

            <div className="topbar-profile-info">
              <strong>{resident.fullName}</strong>
              <span>Resident Account</span>
            </div>

            <ChevronDown
              size={16}
              className="topbar-profile-chevron"
            />

          </button>

          {activeDropdown === "profile" && (
            <div className="profile-dropdown">

              <div className="profile-dropdown-header">
                <strong>Demo Resident</strong>
                <span>RES-DEMO-001</span>
              </div>

              <Link
                to="/profile"
                onClick={() => setActiveDropdown(null)}
              >
                <UserRound size={18} />
                My Profile
              </Link>

              <Link
                to="/help"
                onClick={() => setActiveDropdown(null)}
              >
                <CircleHelp size={18} />
                Help & Support
              </Link>

              <div className="profile-dropdown-divider" />

              <Link
                to="/login"
                className="profile-dropdown-logout"
                onClick={() => setActiveDropdown(null)}
              >
                <LogOut size={18} />
                Logout
              </Link>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Topbar;