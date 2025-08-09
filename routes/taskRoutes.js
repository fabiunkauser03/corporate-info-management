const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Minimal auth guard (no separate file needed)
function ensureAuth(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.redirect('/auth/login');
}

// Public read-only list
router.get('/', taskController.getAllTasks);

// Private CRUD (must be logged in)
router.get('/create', ensureAuth, taskController.showCreateForm);
router.post('/create', ensureAuth, taskController.createTask);
router.get('/edit/:id', ensureAuth, taskController.showEditForm);
router.post('/edit/:id', ensureAuth, taskController.updateTask);
router.post('/delete/:id', ensureAuth, taskController.deleteTask);

module.exports = router;
