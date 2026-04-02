const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjects,
  getProjectById,
  deleteProject,
} = require('../controllers/projectController');
const { validateCreateProject } = require('../middleware/validate');

// POST /api/projects — Create a new project
router.post('/', validateCreateProject, createProject);

// GET /api/projects — List all projects (paginated)
router.get('/', getProjects);

// GET /api/projects/:id — Get single project
router.get('/:id', getProjectById);

// DELETE /api/projects/:id — Delete a project
router.delete('/:id', deleteProject);

module.exports = router;
