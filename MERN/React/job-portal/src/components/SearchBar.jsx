import { useRef } from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  const inputRef = useRef(null);

  const focusSearch = () => {
    inputRef.current.focus();
  };

  return (
    <div className="search-container">

      <input
        ref={inputRef}
        type="text"
        placeholder="Search jobs, companies or skills..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <button
        className="secondary-btn"
        onClick={focusSearch}
      >
        Focus Search
      </button>

    </div>
  );
}

export default SearchBar;