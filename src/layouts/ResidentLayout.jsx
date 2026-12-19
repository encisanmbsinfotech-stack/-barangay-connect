import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import "../styles/ResidentLayout.css";

function ResidentLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="resident-layout">

      {/* Reusable Sidebar */}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Resident Area */}

      <div className="resident-main">

        {/* Official Dashboard Topbar */}

        <Topbar
          sidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Dynamic Page Content */}

        <main className="resident-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default ResidentLayout;