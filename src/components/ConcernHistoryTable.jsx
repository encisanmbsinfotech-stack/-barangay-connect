import { Link } from "react-router-dom";

import {
  ClipboardList,
  MessageSquare,
  Eye,
  MapPin,
  CalendarDays,
  SearchX,
  RotateCcw,
  Info,
} from "lucide-react";

import ConcernStatusBadge from "./ConcernStatusBadge";

import {
  formatConcernDate,
} from "../data/concernData";

import "../styles/ConcernHistoryTable.css";

function ConcernHistoryTable({
  concerns,
  onReset,
}) {
  return (
    <section className="concern-history-table-card">

      {/* Table Heading */}

      <div className="concern-history-table-heading">

        <div className="concern-history-table-icon">
          <ClipboardList size={24} />
        </div>

        <div>

          <h2>Community Concern Records</h2>

          <p>
            Review and track your fictional
            community concern history.
          </p>

        </div>

      </div>

      {concerns.length > 0 ? (

        <div className="concern-table-scroll">

          <table className="concern-history-table">

            <thead>

              <tr>
                <th scope="col">Reference Number</th>
                <th scope="col">Concern Details</th>
                <th scope="col">Location</th>
                <th scope="col">Date Submitted</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>

            </thead>

            <tbody>

              {concerns.map((concern) => (

                <tr key={concern.id}>

                  <td>

                    <span className="concern-table-reference">
                      {concern.id}
                    </span>

                  </td>

                  <td>

                    <div className="concern-table-information">

                      <div className="concern-table-item-icon">
                        <MessageSquare size={19} />
                      </div>

                      <div>

                        <strong>{concern.title}</strong>

                        <span>{concern.category}</span>

                      </div>

                    </div>

                  </td>

                  <td>

                    <div className="concern-table-meta">

                      <MapPin size={15} />

                      <span>{concern.location}</span>

                    </div>

                  </td>

                  <td>

                    <div className="concern-table-meta">

                      <CalendarDays size={15} />

                      <time dateTime={concern.dateSubmitted}>

                        {formatConcernDate(
                          concern.dateSubmitted
                        )}

                      </time>

                    </div>

                  </td>

                  <td>

                    <ConcernStatusBadge
                      status={concern.status}
                    />

                  </td>

                  <td>

                    <Link
                      to={`/concerns/history?concern=${concern.id}`}
                      className="concern-table-view"
                      aria-label={`View details for ${concern.title}`}
                    >

                      <Eye size={16} />
                      View Details

                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      ) : (

        /* Empty State */

        <div className="concern-history-empty">

          <div className="concern-history-empty-icon">
            <SearchX size={42} />
          </div>

          <h3>No Concerns Found</h3>

          <p>
            No fictional concern records match
            your current search or filters.
            Try adjusting your selection.
          </p>

          <button
            type="button"
            className="btn-primary"
            onClick={onReset}
          >
            <RotateCcw size={17} />
            Reset Filters
          </button>

        </div>

      )}

      {/* Table Footer */}

      <div className="concern-history-table-footer">

        <Info size={17} />

        <p>
          All displayed records are fictional
          and intended for academic demonstration.
          Concern statuses do not represent
          actual barangay actions.
        </p>

      </div>

    </section>
  );
}

export default ConcernHistoryTable;