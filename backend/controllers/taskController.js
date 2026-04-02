const { getDatabase } = require('../db/database');
const { getPagination, paginatedResponse } = require('../utils/pagination');
const { AppError } = require('../middleware/errorHandler');

/**
 * POST /projects/:project_id/tasks — Create a new task
 */
function createTask(req, res, next) {
  try {
    const db = getDatabase();
    const { project_id } = req.params;

    // Check project exists
    const project = db
      .prepare('SELECT id FROM projects WHERE id = ?')
      .get(project_id);
    if (!project) {
      throw new AppError('Project not found', 404);
    }

    const {
      title,
      description = '',
      status = 'todo',
      priority = 'medium',
      due_date = null,
    } = req.body;

    const stmt = db.prepare(
      `INSERT INTO tasks (project_id, title, description, status, priority, due_date) 
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    const result = stmt.run(
      project_id,
      title,
      description,
      status,
      priority,
      due_date
    );

    const task = db
      .prepare('SELECT * FROM tasks WHERE id = ?')
      .get(result.lastInsertRowid);

    res.status(201).json({ data: task });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /projects/:project_id/tasks — List tasks with filtering, sorting, pagination
 */
function getTasks(req, res, next) {
  try {
    const db = getDatabase();
    const { project_id } = req.params;

    // Check project exists
    const project = db
      .prepare('SELECT id FROM projects WHERE id = ?')
      .get(project_id);
    if (!project) {
      throw new AppError('Project not found', 404);
    }

    const { page, limit, offset } = getPagination(req.query);
    const { status, sort, order } = req.query;

    // Build WHERE clauses
    let whereClauses = ['project_id = ?'];
    let params = [project_id];

    // Filter by status
    if (status && ['todo', 'in-progress', 'done'].includes(status)) {
      whereClauses.push('status = ?');
      params.push(status);
    }

    const whereSQL = whereClauses.join(' AND ');

    // Sorting
    const allowedSortFields = ['due_date', 'created_at', 'priority', 'title'];
    const sortField = allowedSortFields.includes(sort) ? sort : 'created_at';
    const sortOrder = order === 'asc' ? 'ASC' : 'DESC';

    // For priority sorting, use custom order
    let orderSQL;
    if (sortField === 'priority') {
      orderSQL = `CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 WHEN 'low' THEN 3 END ${sortOrder}`;
    } else {
      // Put NULLs last for due_date
      if (sortField === 'due_date') {
        orderSQL = `${sortField} IS NULL, ${sortField} ${sortOrder}`;
      } else {
        orderSQL = `${sortField} ${sortOrder}`;
      }
    }

    // Get total count
    const { total } = db
      .prepare(`SELECT COUNT(*) as total FROM tasks WHERE ${whereSQL}`)
      .get(...params);

    // Get paginated tasks
    const tasks = db
      .prepare(
        `SELECT * FROM tasks 
         WHERE ${whereSQL} 
         ORDER BY ${orderSQL} 
         LIMIT ? OFFSET ?`
      )
      .all(...params, limit, offset);

    res.json(paginatedResponse(tasks, total, { page, limit }));
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /tasks/:id — Update a task
 */
function updateTask(req, res, next) {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!task) {
      throw new AppError('Task not found', 404);
    }

    // Build dynamic update
    const allowedFields = [
      'title',
      'description',
      'status',
      'priority',
      'due_date',
    ];
    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(req.body[field]);
      }
    }

    if (updates.length === 0) {
      throw new AppError('No valid fields to update', 400);
    }

    values.push(id);
    db.prepare(`UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`).run(
      ...values
    );

    const updatedTask = db
      .prepare('SELECT * FROM tasks WHERE id = ?')
      .get(id);

    res.json({ data: updatedTask });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /tasks/:id — Delete a task
 */
function deleteTask(req, res, next) {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!task) {
      throw new AppError('Task not found', 404);
    }

    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
