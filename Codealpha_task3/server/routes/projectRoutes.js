import express from 'express';
import { getProjects, createProject, updateProject, deleteProject, toggleFavorite } from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getProjects);
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);
router.patch('/:id/favorite', protect, toggleFavorite);

export default router;
