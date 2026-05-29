const express = require('express');
const router = express.Router();
const { deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// Protected route for deleting comments
router.delete('/:id', protect, deleteComment);

module.exports = router;
