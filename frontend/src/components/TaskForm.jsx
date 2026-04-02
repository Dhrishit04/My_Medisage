import { useState } from 'react';

export default function TaskForm({ onSubmit, onCancel, initialData, loading, isEdit }) {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    status: initialData?.status || 'todo',
    priority: initialData?.priority || 'medium',
    due_date: initialData?.due_date || '',
  });
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Task title is required';
    if (form.title.length > 200) errs.title = 'Title must be 200 characters or less';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      due_date: form.due_date || null,
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="task-title">Task Title *</label>
        <input
          id="task-title"
          type="text"
          className="form-input"
          placeholder="Enter task title..."
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          autoFocus
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          className="form-textarea"
          placeholder="Describe the task..."
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="task-status">Status</label>
          <select
            id="task-status"
            className="form-select"
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            className="form-select"
            value={form.priority}
            onChange={(e) => update('priority', e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="task-due-date">Due Date</label>
        <input
          id="task-due-date"
          type="date"
          className="form-input"
          value={form.due_date}
          onChange={(e) => update('due_date', e.target.value)}
        />
      </div>

      <div className="modal-footer" style={{ padding: 0, borderTop: 'none', marginTop: '0.5rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading} id="task-submit-btn">
          {loading ? 'Saving...' : isEdit ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
