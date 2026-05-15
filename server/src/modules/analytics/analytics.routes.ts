import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponseUtil } from '../../utils/response.js';

const router = Router();

// GET /api/v1/analytics/poll/:pollId
router.get(
  '/poll/:pollId',
  asyncHandler(async (_req, res) => {
    // TODO: Get analytics for a poll
    ApiResponseUtil.success(res, { analytics: {}, message: 'Get analytics - not implemented yet' });
  })
);

export default router;
