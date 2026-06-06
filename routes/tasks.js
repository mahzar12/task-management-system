const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { verifyToken } = require('../middleware/auth');

// All routes require authentication
router.use(verifyToken);

// Task CRUD operations
router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/statistics', taskController.getStatistics);
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/toggle-status', taskController.toggleTaskStatus);

module.exports = router;
