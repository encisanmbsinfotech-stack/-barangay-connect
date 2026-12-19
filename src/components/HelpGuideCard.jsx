import { Link } from "react-router-dom";

import {
  FileText,
  ClipboardList,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import "../styles/HelpGuideCard.css";

const guideIcons = {
  document: FileText,
  tracking: ClipboardList,
  concern: MessageSquare,
};

function HelpGuideCard({ guide }) {
  const Icon =
    guideIcons[guide.icon] || FileText;

  return (
    <article className="help-guide-card">

      <div
        className={`help-guide-icon ${guide.color}`}
      >
        <Icon size={28} />
      </div>

      <h3>{guide.title}</h3>

      <p className="help-guide-description">
        {guide.description}
      </p>

      <ol className="help-guide-steps">

        {guide.steps.map((step, index) => (
          <li key={step}>

            <span className="help-guide-number">
              {index + 1}
            </span>

            <p>{step}</p>

          </li>
        ))}

      </ol>

      <Link
        to={guide.path}
        className="help-guide-link"
      >
        {guide.buttonLabel}
        <ArrowRight size={17} />
      </Link>

    </article>
  );
}

export default HelpGuideCard;