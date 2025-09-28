import { SORT_OPTIONS, FILTER_OPTIONS } from '../utils/taskUtils';

function TaskFilters({ 
  searchQuery, 
  onSearchChange, 
  filterBy, 
  onFilterChange, 
  sortBy, 
  onSortChange, 
  taskCount 
}) {
  return (
    <div className="task-filters">
      <div className="filters-header">
        <h3>Task Management</h3>
        <span className="task-count">{taskCount} task{taskCount !== 1 ? 's' : ''}</span>
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="search">Search Tasks</label>
          <div className="search-container">
            <input
              type="text"
              id="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by text, notes, or tags..."
              className="search-input"
            />
            <span className="search-icon">⌕</span>
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="filter">Filter</label>
          <select
            id="filter"
            value={filterBy}
            onChange={(e) => onFilterChange(e.target.value)}
            className="filter-select"
          >
            {Object.values(FILTER_OPTIONS).map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort By</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="filter-select"
          >
            {Object.values(SORT_OPTIONS).map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

      </div>

      {(searchQuery || filterBy !== FILTER_OPTIONS.ALL.value) && (
        <div className="active-filters">
          <span className="active-filters-label">Active filters:</span>
          {searchQuery && (
            <span className="filter-tag">
              Search: "{searchQuery}"
              <button 
                onClick={() => onSearchChange('')}
                className="remove-filter"
                title="Remove search filter"
              >
                ✕
              </button>
            </span>
          )}
          {filterBy !== FILTER_OPTIONS.ALL.value && (
            <span className="filter-tag">
              Filter: {FILTER_OPTIONS[filterBy.toUpperCase()]?.label || filterBy}
              <button 
                onClick={() => onFilterChange(FILTER_OPTIONS.ALL.value)}
                className="remove-filter"
                title="Remove filter"
              >
                ✕
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskFilters;