import { Link } from "react-router-dom";
import {
  LogIn,
  LayoutGrid,
  FilePenLine,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

import "../styles/HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: LogIn,
    title: "Access the Portal",
    description:
      "Enter the resident portal to explore available barangay services.",
  },
  {
    number: "02",
    icon: LayoutGrid,
    title: "Choose a Service",
    description:
      "Select the document or community service that you need.",
  },
  {
    number: "03",
    icon: FilePenLine,
    title: "Submit a Request",
    description:
      "Complete the required information using the online request form.",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Track Your Request",
    description:
      "Monitor your application status through your resident dashboard.",
  },
];

function HowItWorks() {
  return (
    <section
      className="how-it-works"
      id="how-it-works"
    >
      <div className="container">

        {/* Section Heading */}
        <div className="how-heading">
          <span className="section-label">
            SIMPLE AND CONVENIENT
          </span>

          <h2>Barangay Services in Four Easy Steps</h2>

          <p>
            Accessing barangay services doesn't have to be
            complicated. Follow these simple steps to get started.
          </p>
        </div>

        {/* Process Steps */}
        <div className="steps-grid">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                className="step-card"
                key={step.number}
              >
                <div className="step-icon-wrapper">

                  <div className="step-icon">
                    <Icon size={32} />
                  </div>

                  <span className="step-number">
                    {step.number}
                  </span>

                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="how-action">
          <Link to="/login" className="btn-primary">
            Get Started Today
            <ArrowRight size={18} />
          </Link>

          <p>
            Your barangay services are just a few clicks away.
          </p>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;