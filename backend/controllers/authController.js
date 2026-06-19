const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Example of using the singleton connection
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

module.exports = {
  getUser,
};