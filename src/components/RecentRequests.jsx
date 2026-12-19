import { Link } from "react-router-dom";
import {
  FileText,
  ArrowRight,
  Eye,
  ClipboardList,
  Info,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

import { documentRequests } from "../data/residentData";

import "../styles/RecentRequests.css";

/* Format Request Dates */

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-PH",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}

function RecentRequests() {

  /* Get the Five Most Recent Requests */

  const recentRequests = [...documentRequests]
    .sort((a, b) =>
      b.dateRequested.localeCompare(a.dateRequested)
    )
    .slice(0, 5);

  return (
    <section className="dashboard-recent-requests">

      {/* Section Heading */}

      <div className="recent-requests-heading">

        <div>
          <h2>Recent Document Requests</h2>

          <p>
            Keep track of your latest document applications.
          </p>
        </div>

        <Link
          to="/requests"
          className="recent-view-all"
        >
          View All Requests
          <ArrowRight size={16} />
        </Link>

      </div>

      {/* Requests Card */}

      <div className="recent-requests-card">

        {/* Card Header */}

        <div className="recent-card-header">

          <div className="recent-card-title">

            <div className="recent-header-icon">
              <ClipboardList size={22} />
            </div>

            <div>
              <h3>Latest Applications</h3>

              <p>Your recent document request activity</p>
            </div>

          </div>

          <span className="recent-record-count">
            {recentRequests.length} Records
          </span>

        </div>

        {/* Responsive Table */}

        <div
          className="recent-table-wrapper"
          role="region"
          aria-label="Recent document requests table"
          tabIndex={0}
        >

          <table className="recent-requests-table">

            <thead>

              <tr>
                <th scope="col">Request ID</th>
                <th scope="col">Document Type</th>
                <th scope="col">Date Requested</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>

            </thead>

            <tbody>

              {recentRequests.map((request) => (

                <tr key={request.id}>

                  {/* Request Reference */}

                  <td>
                    <span className="recent-request-id">
                      {request.id}
                    </span>
                  </td>

                  {/* Document Information */}

                  <td>

                    <div className="recent-document">

                      <div className="recent-document-icon">
                        <FileText size={19} />
                      </div>

                      <div className="recent-document-info">

                        <strong>
                          {request.document}
                        </strong>

                        <span>
                          {request.purpose}
                        </span>

                      </div>

                    </div>

                  </td>

                  {/* Date Requested */}

                  <td className="recent-request-date">
                    {formatDate(request.dateRequested)}
                  </td>

                  {/* Request Status */}

                  <td>
                    <StatusBadge status={request.status} />
                  </td>

                  {/* View Details */}

                  <td>

                    <Link
                      to={`/requests?request=${request.id}`}
                      className="recent-details-button"
                      title="View request details"
                      aria-label={`View details for ${request.id}`}
                    >
                      <Eye size={16} />
                      <span>View</span>
                    </Link>

                  </td>

                </tr>

              ))}

              {/* Empty State */}

              {recentRequests.length === 0 && (

                <tr>
                  <td
                    colSpan={5}
                    className="recent-empty-state"
                  >
                    No document requests available.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Card Footer */}

        <div className="recent-card-footer">

          <div className="recent-sample-notice">
            <Info size={15} />

            <span>
              All displayed records are fictional sample data.
            </span>
          </div>

          <span className="recent-showing-count">
            Showing {recentRequests.length} of{" "}
            {documentRequests.length} requests
          </span>

        </div>

      </div>

    </section>
  );
}

export default RecentRequests;