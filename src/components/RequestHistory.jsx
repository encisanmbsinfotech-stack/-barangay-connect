import { Link } from "react-router-dom";

import {
  ClipboardList,
  FileText,
  Eye,
  Info,
  CalendarDays,
  Inbox,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

import "../styles/RequestHistory.css";

/* Format Sample Request Date */

function formatDate(date) {
  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function RequestHistory({
  requests,
  totalCount = requests.length,
  onReset,
}) {
  return (
    <section className="request-history-card">

      {/* Table Header */}

      <div className="request-history-header">

        <div className="request-history-title">

          <div className="request-history-header-icon">
            <ClipboardList size={24} />
          </div>

          <div>
            <h2>Document Request History</h2>

            <p>
              Explore your fictional document
              application records.
            </p>
          </div>

        </div>

        <span className="request-history-count">
          {requests.length} Records
        </span>

      </div>

      {/* Request History Table */}

      <div
        className="request-history-table-wrapper"
        role="region"
        aria-label="Document request history"
        tabIndex={0}
      >

        <table className="request-history-table">

          <thead>

            <tr>
              <th scope="col">Request ID</th>
              <th scope="col">Document Type</th>
              <th scope="col">Purpose</th>
              <th scope="col">Date Requested</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>

          </thead>

          <tbody>

            {requests.length > 0 ? (

              requests.map((request) => (

                <tr key={request.id}>

                  <td>
                    <span className="history-request-id">
                      {request.id}
                    </span>
                  </td>

                  <td>

                    <div className="history-document">

                      <div className="history-document-icon">
                        <FileText size={19} />
                      </div>

                      <strong>{request.document}</strong>

                    </div>

                  </td>

                  <td>
                    <span className="history-purpose">
                      {request.purpose}
                    </span>
                  </td>

                  <td>

                    <div className="history-date">
                      <CalendarDays size={15} />
                      {formatDate(request.dateRequested)}
                    </div>

                  </td>

                  <td>
                    <StatusBadge status={request.status} />
                  </td>

                  <td>

                    <Link
                      to={`/requests?request=${request.id}`}
                      className="history-view-button"
                      aria-label={`View details for ${request.id}`}
                    >
                      <Eye size={16} />
                      View Details
                    </Link>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan={6}>

                  <div className="request-history-empty">

  <div className="history-empty-icon">
    <Inbox size={42} />
  </div>

  <h3>No Matching Requests</h3>

  <p>
    We couldn't find any sample requests matching
    your search or selected filters.
  </p>

  <p>
    Try another keyword or reset your filters.
  </p>

  {onReset && (

    <button
      type="button"
      className="history-empty-reset"
      onClick={onReset}
    >
      Reset All Filters
    </button>

  )}

</div>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Table Footer */}

      <div className="request-history-footer">

        <div className="history-sample-notice">

          <Info size={16} />

          <span>
            All displayed records are fictional sample data.
          </span>

        </div>

        <span className="history-record-total">
  Showing {requests.length} of {totalCount} records
</span>

      </div>

    </section>
  );
}

export default RequestHistory;