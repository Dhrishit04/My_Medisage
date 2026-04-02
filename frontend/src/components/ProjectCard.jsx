import { useNavigate } from 'react-router-dom';
import { HiOutlineFolder, HiOutlineTrash } from 'react-icons/hi';

export default function ProjectCard({ project, onDelete }) {
  const navigate = useNavigate();

  const taskCount = project.task_count || 0;
  const completedCount = project.completed_task_count || 0;
  const progress = taskCount > 0 ? (completedCount / taskCount) * 100 : 0;

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      className="card card-clickable project-card animate-in"
      onClick={() => navigate(`/projects/${project.id}`)}
      id={`project-card-${project.id}`}
    >
      <div className="project-card-header">
        <h3 className="project-card-name">{project.name}</h3>
        <button
          className="btn btn-ghost btn-icon"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project);
          }}
          title="Delete project"
          id={`project-delete-${project.id}`}
        >
          <HiOutlineTrash />
        </button>
      </div>

      <p className="project-card-desc">
        {project.description || 'No description provided'}
      </p>

      <div className="project-card-footer">
        <div className="project-card-meta">
          <span>{formatDate(project.created_at)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="project-task-count">
            <HiOutlineFolder />
            {completedCount}/{taskCount} tasks
          </div>
          {taskCount > 0 && (
            <div className="project-progress-bar">
              <div
                className="project-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
