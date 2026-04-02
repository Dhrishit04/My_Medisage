import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineFolder, HiOutlineClipboardList, HiOutlineClock, HiOutlineCheckCircle, HiOutlinePlus } from 'react-icons/hi';
import { projectAPI } from '../api/client';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ projects: 0, tasks: 0, inProgress: 0, completed: 0 });
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await projectAPI.list(1, 100);
      const projects = res.data;

      let totalTasks = 0;
      let completedTasks = 0;

      projects.forEach((p) => {
        totalTasks += p.task_count || 0;
        completedTasks += p.completed_task_count || 0;
      });

      setStats({
        projects: projects.length,
        tasks: totalTasks,
        inProgress: totalTasks - completedTasks,
        completed: completedTasks,
      });

      setRecentProjects(projects.slice(0, 5));
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's an overview of your projects.</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/projects')}
          id="dashboard-view-projects"
        >
          <HiOutlineFolder />
          View Projects
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <HiOutlineFolder />
          </div>
          <div>
            <div className="stat-value">{stats.projects}</div>
            <div className="stat-label">Total Projects</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon teal">
            <HiOutlineClipboardList />
          </div>
          <div>
            <div className="stat-value">{stats.tasks}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <HiOutlineClock />
          </div>
          <div>
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <HiOutlineCheckCircle />
          </div>
          <div>
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div style={{ marginTop: 'var(--space-8)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
          <h2 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, color: 'var(--text-heading)' }}>
            Recent Projects
          </h2>
          <button className="btn btn-secondary" onClick={() => navigate('/projects')} id="dashboard-see-all">
            See all →
          </button>
        </div>

        {recentProjects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <div className="empty-state-title">No projects yet</div>
            <div className="empty-state-desc">Create your first project to get started</div>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/projects')} id="dashboard-create-first">
              <HiOutlinePlus />
              Create Project
            </button>
          </div>
        ) : (
          <div className="tasks-list">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="task-card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div className="task-card-content">
                  <div className="task-card-title">{project.name}</div>
                  <div className="task-card-desc">{project.description || 'No description'}</div>
                </div>
                <div className="task-card-meta">
                  <span className="badge badge-todo">
                    {project.task_count || 0} tasks
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
