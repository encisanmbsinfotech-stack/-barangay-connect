import {
  ClipboardCheck,
  SearchCheck,
  BadgeCheck,
  FileCheck2,
  Check,
  Clock3,
  Info,
} from "lucide-react";

import "../styles/RequestStatusTimeline.css";

/* Illustrative Request Stages */

const requestStages = [
  {
    id: 1,
    title: "Application Submitted",
    description:
      "The sample document application has been submitted.",
    icon: ClipboardCheck,
  },
  {
    id: 2,
    title: "Application Review",
    description:
      "The application is evaluated in the illustrative review process.",
    icon: SearchCheck,
  },
  {
    id: 3,
    title: "Application Approval",
    description:
      "The sample application has reached the approval stage.",
    icon: BadgeCheck,
  },
  {
    id: 4,
    title: "Document Release",
    description:
      "The document request reaches its final illustrative stage.",
    icon: FileCheck2,
  },
];

/* Status Progress Configuration */

const progressConfiguration = {
  "Pending Review": {
    completedStages: 1,
    currentStage: 2,
    color: "amber",
  },

  Approved: {
    completedStages: 3,
    currentStage: 3,
    color: "green",
  },

  Completed: {
    completedStages: 4,
    currentStage: null,
    color: "purple",
  },
};

/* Determine Individual Stage State */

function getStageState(stageId, configuration) {
  if (stageId === configuration.currentStage) {
    return "current";
  }

  if (stageId <= configuration.completedStages) {
    return "completed";
  }

  return "upcoming";
}

function RequestStatusTimeline({
  status,
  title = "Request Status Timeline",
}) {
  const configuration =
    progressConfiguration[status] || {
      completedStages: 0,
      currentStage: null,
      color: "neutral",
    };

  const progressPercentage =
    (configuration.completedStages /
      requestStages.length) *
    100;

  return (
    <section className="status-timeline-card">

      {/* Timeline Heading */}

      <div className="status-timeline-heading">

        <div className="status-timeline-heading-icon">
          <Clock3 size={24} />
        </div>

        <div>
          <h2>{title}</h2>

          <p>
            Illustrative document application progress
          </p>
        </div>

      </div>

      {/* Progress Overview */}

      <div className="status-timeline-overview">

        <div className="status-timeline-progress-heading">

          <div>

            <span>Illustrative Stage Progress</span>

            <strong>{status}</strong>

          </div>

          <strong
            className={`status-timeline-percentage ${configuration.color}`}
          >
            {progressPercentage}%
          </strong>

        </div>

        <div
          className="status-timeline-progress-track"
          role="progressbar"
          aria-label="Illustrative stage progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercentage}
        >

          <div
            className={`status-timeline-progress-fill ${configuration.color}`}
            style={{
              width: `${progressPercentage}%`,
            }}
          />

        </div>

        <p>
          {configuration.completedStages} of{" "}
          {requestStages.length} illustrative stages completed
        </p>

      </div>

      {/* Timeline Stages */}

      <ol className="status-timeline-list">

        {requestStages.map((stage) => {
          const stageState = getStageState(
            stage.id,
            configuration
          );

          const Icon = stage.icon;

          const stageLabel =
            stageState === "completed"
              ? "Completed"
              : stageState === "current"
                ? status === "Approved"
                  ? "Approved"
                  : "Current Stage"
                : "Upcoming";

          return (
            <li
              key={stage.id}
              className={`status-timeline-stage ${stageState} ${configuration.color}`}
              aria-current={
                stageState === "current"
                  ? "step"
                  : undefined
              }
            >

              {/* Stage Icon */}

              <div className="status-timeline-stage-icon">

                {stageState === "completed" ? (
                  <Check
                    size={23}
                    strokeWidth={2.5}
                  />
                ) : (
                  <Icon size={23} />
                )}

              </div>

              {/* Stage Content */}

              <div className="status-timeline-stage-content">

                <div className="status-timeline-stage-top">

                  <span className="status-timeline-stage-number">
                    STAGE {stage.id}
                  </span>

                  <span className="status-timeline-stage-label">
                    {stageLabel}
                  </span>

                </div>

                <h3>{stage.title}</h3>

                <p>{stage.description}</p>

              </div>

            </li>
          );
        })}

      </ol>

      {/* Timeline Legend */}

      <div className="status-timeline-legend">

        <div>
          <span className="timeline-legend-dot completed" />
          Completed
        </div>

        <div>
          <span className="timeline-legend-dot current" />
          Current Stage
        </div>

        <div>
          <span className="timeline-legend-dot upcoming" />
          Upcoming
        </div>

      </div>

      {/* Academic Prototype Notice */}

      <div className="status-timeline-disclaimer">

        <Info size={19} />

        <p>
          This timeline represents fictional application
          stages. The percentage indicates illustrative
          stage completion, not actual processing time.
          No real review, approval, or document release
          takes place.
        </p>

      </div>

    </section>
  );
}

export default RequestStatusTimeline;