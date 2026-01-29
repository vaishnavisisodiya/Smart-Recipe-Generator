import React, { useState } from 'react';
import '../styles/FilterPanel.css';

function FilterPanel({ filters, setFilters }) {
  const [showFilters, setShowFilters] = useState(false);

  const dietOptions = [
    { value: '', label: 'Any Diet' },
    { value: 'vegetarian', label: '🌱 Vegetarian' },
    { value: 'vegan', label: '🥬 Vegan' },
    { value: 'gluten free', label: '🌾 Gluten Free' },
    { value: 'ketogenic', label: '🥑 Keto' },
    { value: 'paleo', label: '🍖 Paleo' },
  ];

  const cuisineOptions = [
    { value: '', label: 'Any Cuisine' },
    { value: 'Italian', label: '🇮🇹 Italian' },
    { value: 'Mexican', label: '🇲🇽 Mexican' },
    { value: 'Chinese', label: '🇨🇳 Chinese' },
    { value: 'Indian', label: '🇮🇳 Indian' },
    { value: 'Japanese', label: '🇯🇵 Japanese' },
    { value: 'Thai', label: '🇹🇭 Thai' },
    { value: 'American', label: '🇺🇸 American' },
    { value: 'Mediterranean', label: '🌊 Mediterranean' },
  ];

  const sortOptions = [
    { value: 'relevance', label: '⭐ Best Match' },
    { value: 'time', label: '⏱️ Quickest' },
    { value: 'popularity', label: '❤️ Most Popular' },
  ];

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    setFilters({
      diet: '',
      cuisine: '',
      maxReadyTime: 60,
      minCalories: 0,
      maxCalories: 2000,
      sort: 'relevance'
    });
  };

  const activeFiltersCount = Object.values(filters).filter(
    (v, i) => i < 2 && v !== ''
  ).length;

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <button
          className="toggle-filters-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          <span>🎛️ Filters & Options</span>
          {activeFiltersCount > 0 && (
            <span className="filter-badge">{activeFiltersCount}</span>
          )}
          <span className="toggle-icon">{showFilters ? '▲' : '▼'}</span>
        </button>
        
        {activeFiltersCount > 0 && (
          <button className="reset-filters-btn" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>

      {showFilters && (
        <div className="filter-content">
          {/* Diet & Cuisine */}
          <div className="filter-row">
            <div className="filter-group">
              <label className="filter-label">Dietary Preference</label>
              <select
                value={filters.diet}
                onChange={(e) => handleFilterChange('diet', e.target.value)}
                className="filter-select"
              >
                {dietOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Cuisine Type</label>
              <select
                value={filters.cuisine}
                onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                className="filter-select"
              >
                {cuisineOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Cooking Time */}
          <div className="filter-group">
            <label className="filter-label">
              Max Cooking Time: {filters.maxReadyTime} minutes
            </label>
            <input
              type="range"
              min="10"
              max="120"
              step="10"
              value={filters.maxReadyTime}
              onChange={(e) => handleFilterChange('maxReadyTime', parseInt(e.target.value))}
              className="filter-range"
            />
            <div className="range-labels">
              <span>10 min</span>
              <span>2 hours</span>
            </div>
          </div>

          {/* Sort By */}
          <div className="filter-group">
            <label className="filter-label">Sort Results By</label>
            <div className="sort-options">
              {sortOptions.map(option => (
                <button
                  key={option.value}
                  className={`sort-btn ${filters.sort === option.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('sort', option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="quick-filters">
            <p className="quick-filters-title">Quick Filters:</p>
            <div className="quick-filter-tags">
              <button
                className={`quick-filter-tag ${filters.diet === 'vegetarian' ? 'active' : ''}`}
                onClick={() => handleFilterChange('diet', filters.diet === 'vegetarian' ? '' : 'vegetarian')}
              >
                🌱 Vegetarian
              </button>
              <button
                className={`quick-filter-tag ${filters.diet === 'vegan' ? 'active' : ''}`}
                onClick={() => handleFilterChange('diet', filters.diet === 'vegan' ? '' : 'vegan')}
              >
                🥬 Vegan
              </button>
              <button
                className={`quick-filter-tag ${filters.maxReadyTime === 30 ? 'active' : ''}`}
                onClick={() => handleFilterChange('maxReadyTime', filters.maxReadyTime === 30 ? 60 : 30)}
              >
                ⚡ Quick (30 min)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FilterPanel;
