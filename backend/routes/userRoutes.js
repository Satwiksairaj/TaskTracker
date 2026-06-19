const express = require('express');
const { getUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/:id').get(protect, getUser);

module.exports = router;