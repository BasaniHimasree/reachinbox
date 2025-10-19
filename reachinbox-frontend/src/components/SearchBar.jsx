import React from 'react';

function SearchBar({ query, setQuery }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search emails..."
        className="w-full p-2 border rounded"
      />
    </div>
  );
}

export default SearchBar;
