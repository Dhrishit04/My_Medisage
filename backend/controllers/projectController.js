const { getDatabase } = require('../db/database');
const { getPagination, paginatedResponse } = require('../utils/pagination');
const { AppError } = require('../middleware/errorHandler');

/**
 * POST /projects — Create a new project
 */
function createProject(req, res, next) {
  try {
    const db = getDatabase();
    const { name, description = '' } = req.body;

    const stmt = db.prepare(
      'INSERT INTO projects (name, description) VALUES (?, ?)'
    );
    const result = stmt.run(name, description);

    const project = db
      .prepare('SELECT * FROM projects WHERE id = ?')
      .get(result.lastInsertRowid);

    res.status(201).json({ data: project });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /projects — List all projects with pagination
 */
function getProjects(req, res, next) {
  try {
    const db = getDatabase();
    const { page, limit, offset } = getPagination(req.query);

    // Get total count
    const { total } = db
      .prepare('SELECT COUNT(*) as total FROM projects')
      .get();

    // Get paginated projects with task counts
    const projects = db
      .prepare(
        `SELECT p.*, 
          (SELECT COUNT(*) FROM tasks WHERE project_id = p.id) as task_count,
          (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND status = 'done') as completed_task_count
        FROM projects p
        ORDER BY p.created_at DESC
        LIMIT ? OFFSET ?`
      )
      .all(limit, offset);

    res.json(paginatedResponse(projects, total, { page, limit }));
  } catch (err) {
    next(err);
  }
}

/**
 * GET /projects/:id — Get a single project
 */
function getProjectById(req, res, next) {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    // Manually aggregating task status categories natively via SQL conditional sums so the UI can construct its status bar.
    const taskSummary = db
      .prepare(
        `SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'todo' THEN 1 ELSE 0 END) as todo,
          SUM(CASE WHEN status = 'in-progress' THEN 1 ELSE 0 END) as in_progress,
          SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as done
        FROM tasks WHERE project_id = ?`
      )
      .get(id);

    res.json({ data: { ...project, taskSummary } });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /projects/:id — Delete a project
 */
function deleteProject(req, res, next) {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(id);

    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  deleteProject,
};
