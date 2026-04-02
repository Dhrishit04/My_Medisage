import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiOutlinePlus, HiArrowLeft, HiOutlineTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { projectAPI, taskAPI } from '../api/client';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Filters & sorting
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('created_at');
  const [order, setOrder] = useState('desc');

  // Modals
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [showDeleteProject, setShowDeleteProject] = useState(false);

  useEffect(() => {
    loadProject();
  }, [id]);

  useEffect(() => {
    if (project) loadTasks();
  }, [project?.id, id, page, status, sort, order]);

  const loadProject = async () => {
    try {
      const res = await projectAPI.get(id);
      setProject(res.data);
    } catch (err) {
      toast.error('Project not found');
      navigate('/projects');
    }
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await taskAPI.list(id, { page, limit: 10, status, sort, order });
      setTasks(res.data);
      setPagination(res.pagination);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data) => {
    try {
      setSaving(true);
      await taskAPI.create(id, data);
      toast.success('Task created!');
      setShowCreateTask(false);
      loadTasks();
      loadProject();
    } catch (err) {
      toast.error(err.message || 'Failed to create task');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateTask = async (data) => {
    try {
      setSaving(true);
      await taskAPI.update(editingTask.id, data);
      toast.success('Task updated!');
      setEditingTask(null);
      loadTasks();
      loadProject();
    } catch (err) {
      toast.error(err.message || 'Failed to update task');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskAPI.update(taskId, { status: newStatus });
      loadTasks();
      loadProject();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteTask = async () => {
    if (!deletingTask) return;
    try {
      setSaving(true);
      await taskAPI.delete(deletingTask.id);
      toast.success('Task deleted');
      setDeletingTask(null);
      loadTasks();
      loadProject();
    } catch (err) {
      toast.error(err.message || 'Failed to delete task');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async () => {
    try {
      setSaving(true);
      await projectAPI.delete(id);
      toast.success('Project deleted');
      navigate('/projects');
    } catch (err) {
      toast.error(err.message || 'Failed to delete project');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusFilter = (newStatus) => {
    setStatus(newStatus);
    setPage(1);
  };

  if (!project) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  const taskSummary = project.taskSummary || {};

  return (
    <div>
      {/* Back link */}
      <button className="back-link" onClick={() => navigate('/projects')} id="back-to-projects">
        <HiArrowLeft />
        Back to Projects
      </button>

      {/* Project Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">{project.name}</h1>
          <p className="page-subtitle">{project.description || 'No description'}</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => setShowCreateTask(true)}
            id="create-task-btn"
          >
            <HiOutlinePlus />
            Add Task
          </button>
          <button
            className="btn btn-danger btn-lg"
            onClick={() => setShowDeleteProject(true)}
            id="delete-project-btn"
          >
            <HiOutlineTrash />
          </button>
        </div>
      </div>

      {/* Task Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">📋</div>
          <div>
            <div className="stat-value">{taskSummary.total || 0}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber">⏳</div>
          <div>
            <div className="stat-value">{taskSummary.todo || 0}</div>
            <div className="stat-label">To Do</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue">🔄</div>
          <div>
            <div className="stat-value">{taskSummary.in_progress || 0}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div>
            <div className="stat-value">{taskSummary.done || 0}</div>
            <div className="stat-label">Done</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <TaskFilters
        status={status}
        sort={sort}
        order={order}
        onStatusChange={handleStatusFilter}
        onSortChange={setSort}
        onOrderChange={setOrder}
      />

      {/* Tasks List */}
      {loading && tasks.length === 0 ? (
        <div className="loading-spinner">
          <div className="spinner" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">✨</div>
          <div className="empty-state-title">
            {status ? 'No tasks match this filter' : 'No tasks yet'}
          </div>
          <div className="empty-state-desc">
            {status ? 'Try a different filter or add new tasks' : 'Add your first task to this project'}
          </div>
          {!status && (
            <button className="btn btn-primary btn-lg" onClick={() => setShowCreateTask(true)} id="empty-create-task">
              <HiOutlinePlus />
              Add Task
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="tasks-list">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={setEditingTask}
                onDelete={setDeletingTask}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </>
      )}

      {/* Create Task Modal */}
      <Modal
        isOpen={showCreateTask}
        onClose={() => setShowCreateTask(false)}
        title="Create New Task"
      >
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setShowCreateTask(false)}
          loading={saving}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        title="Edit Task"
      >
        {editingTask && (
          <TaskForm
            onSubmit={handleUpdateTask}
            onCancel={() => setEditingTask(null)}
            initialData={editingTask}
            loading={saving}
            isEdit
          />
        )}
      </Modal>

      {/* Delete Task Confirmation */}
      <Modal
        isOpen={!!deletingTask}
        onClose={() => setDeletingTask(null)}
        title="Delete Task"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setDeletingTask(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDeleteTask} disabled={saving} id="confirm-delete-task">
              {saving ? 'Deleting...' : 'Delete Task'}
            </button>
          </>
        }
      >
        <p className="confirm-text">
          Are you sure you want to delete <strong>{deletingTask?.title}</strong>?
        </p>
      </Modal>

      {/* Delete Project Confirmation */}
      <Modal
        isOpen={showDeleteProject}
        onClose={() => setShowDeleteProject(false)}
        title="Delete Project"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowDeleteProject(false)}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDeleteProject} disabled={saving} id="confirm-delete-project-detail">
              {saving ? 'Deleting...' : 'Delete Project'}
            </button>
          </>
        }
      >
        <p className="confirm-text">
          Are you sure you want to delete <strong>{project.name}</strong>?
          <br />
          This will permanently delete all tasks in this project.
        </p>
      </Modal>
    </div>
  );
}
