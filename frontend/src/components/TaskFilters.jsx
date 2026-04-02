export default function TaskFilters({ status, sort, order, onStatusChange, onSortChange, onOrderChange }) {
  const statuses = [
    { value: '', label: 'All' },
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  return (
    <div className="filters-bar">
      <div className="filter-group">
        <span className="filter-label">Status</span>
        {statuses.map((s) => (
          <button
            key={s.value}
            className={`filter-btn ${status === s.value ? 'active' : ''}`}
            onClick={() => onStatusChange(s.value)}
            id={`filter-status-${s.value || 'all'}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="filter-group" style={{ marginLeft: 'auto' }}>
        <span className="filter-label">Sort</span>
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          id="sort-select"
        >
          <option value="created_at">Created Date</option>
          <option value="due_date">Due Date</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>

        <button
          className="filter-btn"
          onClick={() => onOrderChange(order === 'asc' ? 'desc' : 'asc')}
          title={order === 'asc' ? 'Ascending' : 'Descending'}
          id="sort-order-btn"
        >
          {order === 'asc' ? '↑ Asc' : '↓ Desc'}
        </button>
      </div>
    </div>
  );
}
