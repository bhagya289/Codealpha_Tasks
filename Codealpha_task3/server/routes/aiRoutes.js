import express from 'express';
import { generateTaskDetails, generateProjectSummary, generateProductivityInsights } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/generate-task', protect, generateTaskDetails);
router.post('/project-summary', protect, generateProjectSummary);
router.get('/insights', protect, generateProductivityInsights);

export default router;
