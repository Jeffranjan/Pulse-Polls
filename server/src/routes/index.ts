import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import pollsRoutes from '../modules/polls/polls.routes.js';
import responsesRoutes from '../modules/responses/responses.routes.js';
import analyticsRoutes from '../modules/analytics/analytics.routes.js';

const router = Router();

// Health check
router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/polls', pollsRoutes);
router.use('/responses', responsesRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
