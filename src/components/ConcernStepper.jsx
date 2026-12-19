import { Check } from "lucide-react";

import "../styles/ConcernStepper.css";

const steps = [
  {
    id: 1,
    title: "Concern Details",
    description: "Complete the report",
  },
  {
    id: 2,
    title: "Review Concern",
    description: "Verify information",
  },
  {
    id: 3,
    title: "Confirmation",
    description: "Simulation outcome",
  },
];

function ConcernStepper({ currentStep = 1 }) {
  return (
    <nav
      className="concern-stepper"
      aria-label="Concern submission progress"
    >
      <ol className="concern-stepper-list">

        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          const stepState = isCompleted
            ? "completed"
            : isActive
              ? "active"
              : "upcoming";

          return (
            <li
              key={step.id}
              className={`concern-step ${stepState}`}
              aria-current={isActive ? "step" : undefined}
            >

              <div className="concern-step-number">

                {isCompleted ? (
                  <Check size={21} />
                ) : (
                  step.id
                )}

              </div>

              <div className="concern-step-content">

                <strong>{step.title}</strong>

                <span>{step.description}</span>

              </div>

            </li>
          );
        })}

      </ol>
    </nav>
  );
}

export default ConcernStepper;