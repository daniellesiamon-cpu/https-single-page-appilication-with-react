import React from 'react';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-container">
      <label htmlFor="search" className="search-label">Filter Projects</label>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          id="search"
          type="text"
          className="search-input"
          placeholder="Search by title, technology, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button className="clear-btn" onClick={() => setSearchTerm('')}>
            ✕
          </button>
        )}
      </div>
    </div>
  );
}