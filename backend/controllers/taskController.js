const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

// Example of using the singleton connection
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
});

module.exports = {
  getTasks,
};