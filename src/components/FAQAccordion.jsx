import { useState } from "react";

import {
  ChevronDown,
  CircleHelp,
  SearchX,
  RotateCcw,
} from "lucide-react";

import "../styles/FAQAccordion.css";

function FAQAccordion({
  questions,
  onReset,
}) {
  const [openId, setOpenId] = useState(null);

  function toggleQuestion(id) {
    setOpenId((currentId) =>
      currentId === id ? null : id
    );
  }

  if (questions.length === 0) {
    return (
      <div className="faq-empty-state">

        <div className="faq-empty-icon">
          <SearchX size={36} />
        </div>

        <h3>No Questions Found</h3>

        <p>
          Try a different search keyword
          or select another category.
        </p>

        <button
          type="button"
          className="btn-secondary"
          onClick={onReset}
        >
          <RotateCcw size={17} />
          Reset Search
        </button>

      </div>
    );
  }

  return (
    <div className="faq-accordion">

      {questions.map((item) => {
        const isOpen = openId === item.id;

        return (
          <article
            key={item.id}
            className={`faq-item ${
              isOpen ? "open" : ""
            }`}
          >

            <h3 className="faq-question-heading">

              <button
                type="button"
                id={`faq-button-${item.id}`}
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                onClick={() => toggleQuestion(item.id)}
              >

                <div className="faq-question-icon">
                  <CircleHelp size={21} />
                </div>

                <div className="faq-question-content">

                  <span>{item.category}</span>

                  <strong>{item.question}</strong>

                </div>

                <ChevronDown
                  size={21}
                  className="faq-chevron"
                />

              </button>

            </h3>

            <div
              id={`faq-answer-${item.id}`}
              className="faq-answer"
              role="region"
              aria-labelledby={`faq-button-${item.id}`}
              hidden={!isOpen}
            >

              <p>{item.answer}</p>

            </div>

          </article>
        );
      })}

    </div>
  );
}

export default FAQAccordion;