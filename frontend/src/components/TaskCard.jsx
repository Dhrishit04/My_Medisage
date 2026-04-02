import { HiOutlinePencil, HiOutlineTrash, HiOutlineClock } from 'react-icons/hi';

const STATUS_LABELS = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
};

const PRIORITY_LABELS = {
  'low': 'Low',
  'medium': 'Medium',
  'high': 'High',
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = () => {
    if (!task.due_date || task.status === 'done') return false;
    return new Date(task.due_date) < new Date();
  };

  const handleStatusCycle = () => {
    const cycle = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };
    onStatusChange(task.id, cycle[task.status]);
  };

  return (
    <div className="task-card animate-in" id={`task-card-${task.id}`}>
      <div className="task-card-content">
        <div className="task-card-title">{task.title}</div>
        {task.description && (
          <div className="task-card-desc">{task.description}</div>
        )}
      </div>

      <div className="task-card-meta">
        <div style={{ width: '80px', display: 'flex', alignItems: 'center' }}>
          {task.due_date && (
            <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
              <HiOutlineClock />
              {formatDate(task.due_date)}
            </span>
          )}
        </div>

        <div style={{ width: '90px', display: 'flex', justifyContent: 'center' }}>
          <span className={`badge badge-${task.priority}`} style={{ width: '100%', justifyContent: 'center' }}>
            <span className="badge-dot" />
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>

        <div style={{ width: '100px', display: 'flex', justifyContent: 'center' }}>
          <button
            className={`badge badge-${task.status === 'in-progress' ? 'in-progress' : task.status}`}
            onClick={handleStatusCycle}
            title="Click to change status"
            style={{ cursor: 'pointer', border: 'none', width: '100%', justifyContent: 'center' }}
            id={`task-status-${task.id}`}
          >
            {STATUS_LABELS[task.status]}
          </button>
        </div>
      </div>

      <div className="task-card-actions">
        <button
          className="btn btn-ghost btn-icon"
          onClick={() => onEdit(task)}
          title="Edit task"
          id={`task-edit-${task.id}`}
        >
          <HiOutlinePencil />
        </button>
        <button
          className="btn btn-ghost btn-icon"
          onClick={() => onDelete(task)}
          title="Delete task"
          id={`task-delete-${task.id}`}
        >
          <HiOutlineTrash />
        </button>
      </div>
    </div>
  );
}
