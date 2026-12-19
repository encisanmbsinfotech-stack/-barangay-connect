import { Check } from "lucide-react";
import "../styles/RequestStepper.css";

const steps = [
  {
    number: 1,
    title: "Application Details",
    description: "Complete the request form",
  },
  {
    number: 2,
    title: "Review Application",
    description: "Check your information",
  },
  {
    number: 3,
    title: "Confirmation",
    description: "Request completed",
  },
];

function RequestStepper({ currentStep = 1 }) {
  return (
    <nav
      className="request-stepper"
      aria-label="Application progress"
    >
      <ol className="request-stepper-list">

        {steps.map((step) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;

          return (
            <li
              key={step.number}
              className={`request-step ${
                isCompleted
                  ? "completed"
                  : isActive
                  ? "active"
                  : "upcoming"
              }`}
              aria-current={isActive ? "step" : undefined}
            >

              <div className="request-step-circle">

                {isCompleted ? (
                  <Check size={21} />
                ) : (
                  step.number
                )}

              </div>

              <div className="request-step-content">

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>

            </li>
          );
        })}

      </ol>
    </nav>
  );
}

export default RequestStepper;