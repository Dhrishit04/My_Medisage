const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const {
  validateCreateTask,
  validateUpdateTask,
} = require('../middleware/validate');

// POST /api/projects/:project_id/tasks — Create a new task
router.post('/projects/:project_id/tasks', validateCreateTask, createTask);

// GET /api/projects/:project_id/tasks — List tasks (filtered, sorted, paginated)
router.get('/projects/:project_id/tasks', getTasks);

// PUT /api/tasks/:id — Update a task
router.put('/tasks/:id', validateUpdateTask, updateTask);

// DELETE /api/tasks/:id — Delete a task
router.delete('/tasks/:id', deleteTask);

module.exports = router;
