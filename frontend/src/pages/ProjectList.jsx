import { useState, useEffect } from 'react';
import { HiOutlinePlus } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { projectAPI } from '../api/client';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [showDelete, setShowDelete] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProjects();
  }, [page]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await projectAPI.list(page, 9);
      setProjects(res.data);
      setPagination(res.pagination);
    } catch (err) {
      toast.error('Failed to load projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      setSaving(true);
      await projectAPI.create(data);
      toast.success('Project created successfully!');
      setShowCreate(false);
      setPage(1);
      loadProjects();
    } catch (err) {
      toast.error(err.message || 'Failed to create project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!showDelete) return;
    try {
      setSaving(true);
      await projectAPI.delete(showDelete.id);
      toast.success('Project deleted');
      setShowDelete(null);
      loadProjects();
    } catch (err) {
      toast.error(err.message || 'Failed to delete project');
    } finally {
      setSaving(false);
    }
  };

  if (loading && projects.length === 0) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            {pagination ? `${pagination.total} project${pagination.total !== 1 ? 's' : ''}` : 'Manage your projects'}
          </p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setShowCreate(true)}
          id="create-project-btn"
        >
          <HiOutlinePlus />
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📁</div>
          <div className="empty-state-title">No projects found</div>
          <div className="empty-state-desc">Create your first project to start managing tasks</div>
          <button className="btn btn-primary btn-lg" onClick={() => setShowCreate(true)} id="empty-create-project">
            <HiOutlinePlus />
            Create Project
          </button>
        </div>
      ) : (
        <>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={setShowDelete}
              />
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </>
      )}

      {/* Create Modal */}
      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create New Project"
      >
        <ProjectForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
          loading={saving}
        />
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!showDelete}
        onClose={() => setShowDelete(null)}
        title="Delete Project"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowDelete(null)}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={saving} id="confirm-delete-project">
              {saving ? 'Deleting...' : 'Delete Project'}
            </button>
          </>
        }
      >
        <p className="confirm-text">
          Are you sure you want to delete <strong>{showDelete?.name}</strong>?
          <br />
          This will also delete all tasks in this project.
        </p>
      </Modal>
    </div>
  );
}
