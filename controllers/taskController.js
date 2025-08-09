const Task = require('../models/Task');

// Show all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    console.log("Fetched tasks from DB:", tasks);  // ✅ DEBUG LOG
    res.render('tasks/list', { title: 'Task List', tasks });
  } catch (err) {
    console.error("Error in getAllTasks:", err);
    res.status(500).send('Server Error');
  }
};

// Show create form
exports.showCreateForm = (req, res) => {
  res.render('tasks/create');
};

// Create new task
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;
    await Task.create({ title, description, status, dueDate });
    res.redirect('/tasks');
  } catch (err) {
    res.status(500).send('Error creating task');
  }
};

// Show edit form
exports.showEditForm = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    res.render('tasks/edit', { task });
  } catch (err) {
    res.status(500).send('Error loading task');
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;
    await Task.findByIdAndUpdate(req.params.id, { title, description, status, dueDate });
    res.redirect('/tasks');
  } catch (err) {
    res.status(500).send('Error updating task');
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect('/tasks');
  } catch (err) {
    res.status(500).send('Error deleting task');
  }
};
