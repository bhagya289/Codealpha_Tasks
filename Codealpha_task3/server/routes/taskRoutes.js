import express from 'express';
import { getTasks, createTask, updateTask, deleteTask, getComments, addComment } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getTasks);
router.post('/', protect, createTask);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);
router.get('/:taskId/comments', protect, getComments);
router.post('/:taskId/comments', protect, addComment);

export default router;
