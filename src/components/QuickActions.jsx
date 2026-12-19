import { Link } from "react-router-dom";
import {
  FileText,
  House,
  HandHeart,
  ClipboardList,
  MessageSquare,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";

import "../styles/QuickActions.css";

const quickActions = [
 {
  id: 1,
  title: "Barangay Clearance",
  description: "Request a barangay clearance.",
  icon: FileText,
  color: "green",
  path: "/services/request/barangay-clearance",
},
{
  id: 2,
  title: "Certificate of Residency",
  description: "Request proof of residency.",
  icon: House,
  color: "blue",
  path: "/services/request/certificate-of-residency",
},
{
  id: 3,
  title: "Certificate of Indigency",
  description: "Access indigency certification.",
  icon: HandHeart,
  color: "amber",
  path: "/services/request/certificate-of-indigency",
},
  {
    id: 4,
    title: "Track My Requests",
    description: "Monitor your application status.",
    icon: ClipboardList,
    color: "purple",
    path: "/requests",
  },
  {
    id: 5,
    title: "Submit a Concern",
    description: "Share your community concerns.",
    icon: MessageSquare,
    color: "teal",
    path: "/concerns",
  },
  {
    id: 6,
    title: "Announcements",
    description: "Explore the latest community updates.",
    icon: Megaphone,
    color: "rose",
    path: "/announcements",
  },
];

function QuickActions() {
  return (
    <section className="dashboard-quick-actions">

      {/* Section Heading */}

      <div className="quick-actions-heading">

        <h2>Quick Actions</h2>

        <p>
          Easily access the barangay services you need.
        </p>

      </div>

      {/* Quick Actions Grid */}

      <div className="quick-actions-grid">

        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.id}
              to={action.path}
              className="quick-action-card"
            >

              <div
                className={`quick-action-icon ${action.color}`}
              >
                <Icon size={25} />
              </div>

              <div className="quick-action-content">

                <h3>{action.title}</h3>

                <p>{action.description}</p>

              </div>

              <ArrowUpRight
                size={18}
                className="quick-action-arrow"
                aria-hidden="true"
              />

            </Link>
          );
        })}

      </div>

    </section>
  );
}

export default QuickActions;