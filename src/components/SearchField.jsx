import "./SearchField.css";

function SearchField({ searchTerm, onSearchChange }) {
  return (
    <div className="search-field">
      <input
        type="text"
        placeholder="Search plants..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchField;
