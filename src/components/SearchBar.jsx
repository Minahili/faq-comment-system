const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="d-flex mb-4">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Search FAQs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button className="btn btn-primary">Search</button>
    </div>
  );
};

export default SearchBar;
