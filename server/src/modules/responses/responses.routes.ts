import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponseUtil } from '../../utils/response.js';

const router = Router();

// POST /api/v1/responses
router.post(
  '/',
  asyncHandler(async (_req, res) => {
    // TODO: Submit poll response
    ApiResponseUtil.created(res, { message: 'Submit response - not implemented yet' });
  })
);

// GET /api/v1/responses/poll/:pollId
router.get(
  '/poll/:pollId',
  asyncHandler(async (_req, res) => {
    // TODO: Get all responses for a poll
    ApiResponseUtil.success(res, { responses: [], message: 'Get responses - not implemented yet' });
  })
);

export default router;
