import {
  Clock3,
  BadgeCheck,
  CheckCircle2,
  CircleHelp,
} from "lucide-react";

import "../styles/StatusBadge.css";

const statusConfig = {
  "Pending Review": {
    color: "pending",
    icon: Clock3,
  },
  Approved: {
    color: "approved",
    icon: BadgeCheck,
  },
  Completed: {
    color: "completed",
    icon: CheckCircle2,
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || {
    color: "unknown",
    icon: CircleHelp,
  };

  const Icon = config.icon;

  return (
    <span className={`status-badge ${config.color}`}>
      <Icon size={13} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export default StatusBadge;