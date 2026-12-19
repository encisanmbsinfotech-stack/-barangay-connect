import {
  Send,
  Clock3,
  Wrench,
  CheckCircle2,
  CircleHelp,
} from "lucide-react";

import "../styles/ConcernStatusBadge.css";

const concernStatusConfig = {
  Submitted: {
    icon: Send,
    className: "submitted",
  },

  "Under Review": {
    icon: Clock3,
    className: "under-review",
  },

  "In Progress": {
    icon: Wrench,
    className: "in-progress",
  },

  Resolved: {
    icon: CheckCircle2,
    className: "resolved",
  },
};

function ConcernStatusBadge({ status }) {
  const configuration =
    concernStatusConfig[status] || {
      icon: CircleHelp,
      className: "unknown",
    };

  const Icon = configuration.icon;

  return (
    <span
      className={`concern-status-badge ${configuration.className}`}
    >
      <Icon size={13} />

      <span>
        {status || "Unknown"}
      </span>
    </span>
  );
}

export default ConcernStatusBadge;