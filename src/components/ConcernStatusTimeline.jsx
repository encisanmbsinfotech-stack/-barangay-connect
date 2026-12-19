import {
  Send,
  SearchCheck,
  Wrench,
  CheckCircle2,
  Check,
  Clock3,
  Info,
} from "lucide-react";

import "../styles/ConcernStatusTimeline.css";

/* Concern Processing Stages */

const concernStages = [
  {
    id: 1,
    title: "Concern Submitted",
    description:
      "The fictional concern has been recorded in the simulation.",
    icon: Send,
  },
  {
    id: 2,
    title: "Under Review",
    description:
      "The concern is undergoing illustrative assessment.",
    icon: SearchCheck,
  },
  {
    id: 3,
    title: "In Progress",
    description:
      "The concern is being addressed in the simulated workflow.",
    icon: Wrench,
  },
  {
    id: 4,
    title: "Resolved",
    description:
      "The fictional concern has reached its final status.",
    icon: CheckCircle2,
  },
];

/* Status Configuration */

const statusConfiguration = {
  Submitted: {
    progress: 25,
    currentStage: 1,
    color: "blue",
    message:
      "Your fictional concern has been submitted and is awaiting review.",
  },

  "Under Review": {
    progress: 50,
    currentStage: 2,
    color: "amber",
    message:
      "Your fictional concern is currently undergoing assessment.",
  },

  "In Progress": {
    progress: 75,
    currentStage: 3,
    color: "purple",
    message:
      "Your fictional concern is currently being addressed.",
  },

  Resolved: {
    progress: 100,
    currentStage: 4,
    color: "green",
    message:
      "Your fictional concern has reached its resolved status.",
  },
};

function ConcernStatusTimeline({
  status,
  title = "Concern Status Timeline",
}) {
  const configuration =
    statusConfiguration[status] || {
      progress: 0,
      currentStage: 0,
      color: "neutral",
      message: "No illustrative status is available.",
    };

  return (
    <section className="concern-timeline">

      {/* Timeline Heading */}

      <div className="concern-timeline-heading">

        <div className="concern-timeline-heading-icon">
          <Clock3 size={23} />
        </div>

        <div>
          <h2>{title}</h2>

          <p>
            Monitor the illustrative progress
            of your community concern.
          </p>
        </div>

      </div>

      {/* Progress Overview */}

      <div className="concern-timeline-progress">

        <div className="concern-progress-heading">

          <span>Illustrative Progress</span>

          <strong>
            {configuration.progress}%
          </strong>

        </div>

        <div
          className="concern-progress-track"
          role="progressbar"
          aria-label="Illustrative concern progress"
          aria-valuenow={configuration.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <div
            className={`concern-progress-fill ${configuration.color}`}
            style={{
              width: `${configuration.progress}%`,
            }}
          />

        </div>

        <p>{configuration.message}</p>

      </div>

      {/* Timeline Stages */}

      <ol className="concern-timeline-list">

        {concernStages.map((stage) => {

          const Icon = stage.icon;

          const isCompleted =
            stage.id < configuration.currentStage ||
            configuration.progress === 100;

          const isCurrent =
            stage.id === configuration.currentStage &&
            configuration.progress !== 100;

          const stageState = isCompleted
            ? "completed"
            : isCurrent
              ? "current"
              : "upcoming";

          return (
            <li
              key={stage.id}
              className={`concern-timeline-stage ${stageState}`}
              aria-current={
                isCurrent ? "step" : undefined
              }
            >

              <div className="concern-timeline-marker">

                {isCompleted ? (
                  <Check size={20} />
                ) : (
                  <Icon size={20} />
                )}

              </div>

              <div className="concern-timeline-content">

                <div className="concern-timeline-stage-heading">

                  <h3>{stage.title}</h3>

                  <span className="concern-timeline-stage-label">

                    {isCompleted
                      ? "Completed"
                      : isCurrent
                        ? "Current Status"
                        : "Upcoming"}

                  </span>

                </div>

                <p>{stage.description}</p>

              </div>

            </li>
          );
        })}

      </ol>

      {/* Simulation Notice */}

      <div className="concern-timeline-notice">

        <Info size={17} />

        <p>
          This timeline represents fictional workflow
          milestones for academic demonstration.
          It does not reflect actual barangay processing.
        </p>

      </div>

    </section>
  );
}

export default ConcernStatusTimeline;