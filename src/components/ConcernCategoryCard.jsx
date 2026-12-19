import {
  Trash2,
  Lightbulb,
  Construction,
  Droplets,
  Volume2,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import "../styles/ConcernCategoryCard.css";

const categoryIcons = {
  trash: Trash2,
  light: Lightbulb,
  road: Construction,
  water: Droplets,
  volume: Volume2,
  shield: ShieldCheck,
};

function ConcernCategoryCard({
  category,
  onSelect,
}) {
  const Icon =
    categoryIcons[category.icon] ||
    MessageSquare;

  return (
    <article className="concern-category-card">

      <div
        className={`concern-category-card-icon ${category.color}`}
      >
        <Icon size={28} />
      </div>

      <h3>{category.title}</h3>

      <p>{category.description}</p>

      <button
        type="button"
        className="concern-category-action"
        onClick={() => onSelect(category)}
        aria-label={`Report ${category.title} concern`}
      >
        Report a Concern

        <ArrowRight size={17} />
      </button>

    </article>
  );
}

export default ConcernCategoryCard;