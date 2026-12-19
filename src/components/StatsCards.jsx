import { Link } from "react-router-dom";
import {
  FileText,
  Clock3,
  BadgeCheck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import { documentRequests } from "../data/residentData";
import "../styles/StatsCards.css";

function StatsCards() {
  const statistics = [
    {
      id: 1,
      title: "Total Requests",
      value: documentRequests.length,
      description: "All document applications",
      icon: FileText,
      color: "blue",
    },
    {
      id: 2,
      title: "Pending Review",
      value: documentRequests.filter(
        (request) => request.status === "Pending Review"
      ).length,
      description: "Awaiting barangay review",
      icon: Clock3,
      color: "amber",
    },
    {
      id: 3,
      title: "Approved Requests",
      value: documentRequests.filter(
        (request) => request.status === "Approved"
      ).length,
      description: "Approved applications",
      icon: BadgeCheck,
      color: "green",
    },
    {
      id: 4,
      title: "Completed Requests",
      value: documentRequests.filter(
        (request) => request.status === "Completed"
      ).length,
      description: "Completed transactions",
      icon: CheckCircle2,
      color: "purple",
    },
  ];

  return (
    <section className="dashboard-statistics">

      <div className="stats-section-heading">

        <div>
          <h2>Request Overview</h2>

          <p>
            A summary of your document applications.
          </p>
        </div>

        <Link
          to="/requests"
          className="stats-view-link"
        >
          View All Requests
          <ArrowUpRight size={16} />
        </Link>

      </div>

      <div className="stats-grid">

        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className={`stat-card ${stat.color}`}
              key={stat.id}
            >

              <div className="stat-card-top">

                <div
                  className={`stat-icon ${stat.color}`}
                >
                  <Icon size={24} />
                </div>

                <span className="stat-sample-badge">
                  Sample
                </span>

              </div>

              <div className="stat-value">
                {stat.value}
              </div>

              <h3>{stat.title}</h3>

              <p>{stat.description}</p>

            </article>
          );
        })}

      </div>

    </section>
  );
}

export default StatsCards;