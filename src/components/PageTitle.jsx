import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "BarangayConnect | Resident Services Portal",
  "/login": "Resident Login",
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

function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const currentPath =
      pathname.replace(/\/+$/, "") || "/";

    if (currentPath === "/") {
      document.title = pageTitles["/"];
      return;
    }

    if (currentPath.startsWith("/services/request/")) {
      document.title =
        "Document Application | BarangayConnect";

      return;
    }

    const currentTitle =
      pageTitles[currentPath] || "Resident Services Portal";

    document.title =
      `${currentTitle} | BarangayConnect`;

  }, [pathname]);

  return null;
}

export default PageTitle;