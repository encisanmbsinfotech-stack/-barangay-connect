import {
  Search,
  X,
} from "lucide-react";

import "../styles/HelpSearch.css";

function HelpSearch({
  searchTerm,
  onSearchChange,
}) {
  return (
    <div className="help-search">

      <Search
        size={22}
        className="help-search-icon"
      />

      <input
        type="search"
        value={searchTerm}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
        placeholder="Search frequently asked questions..."
        aria-label="Search frequently asked questions"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="help-search-clear"
        >
          <X size={20} />
        </button>
      )}

    </div>
  );
}

export default HelpSearch;