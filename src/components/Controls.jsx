import React from "react";

export default function Controls({
  query,
  setQuery,
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="controls">
      <input
        className="input"
        type="text"
        placeholder="Search by name or artist…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        className="select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="abstract">Abstract</option>
        <option value="3d">3D</option>
        <option value="pixel">Pixel</option>
        <option value="photography">Photography</option>
        <option value="illustration">Illustration</option>
      </select>

      <div className="price-row">
        <input
          className="input"
          type="number"
          min="0"
          step="0.01"
          placeholder="Min ETH"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <span className="muted">—</span>
        <input
          className="input"
          type="number"
          min="0"
          step="0.01"
          placeholder="Max ETH"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <select
        className="select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="featured">Sort: Featured</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="name-asc">Name: A → Z</option>
        <option value="name-desc">Name: Z → A</option>
      </select>
    </div>
  );
}
