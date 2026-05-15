import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponseUtil } from '../../utils/response.js';

const router = Router();

// GET /api/v1/polls
router.get(
  '/',
  asyncHandler(async (_req, res) => {
    // TODO: Get all polls with pagination
    ApiResponseUtil.success(res, { polls: [], message: 'Get polls - not implemented yet' });
  })
);

// POST /api/v1/polls
router.post(
  '/',
  asyncHandler(async (_req, res) => {
    // TODO: Create new poll
    ApiResponseUtil.created(res, { message: 'Create poll - not implemented yet' });
  })
);

// GET /api/v1/polls/:id
router.get(
  '/:id',
  asyncHandler(async (_req, res) => {
    // TODO: Get poll by ID
    ApiResponseUtil.success(res, { message: 'Get poll by ID - not implemented yet' });
  })
);

// PUT /api/v1/polls/:id
router.put(
  '/:id',
  asyncHandler(async (_req, res) => {
    // TODO: Update poll
    ApiResponseUtil.success(res, { message: 'Update poll - not implemented yet' });
  })
);

// DELETE /api/v1/polls/:id
router.delete(
  '/:id',
  asyncHandler(async (_req, res) => {
    // TODO: Delete poll
    ApiResponseUtil.noContent(res);
  })
);

// GET /api/v1/polls/:id/public
router.get(
  '/:id/public',
  asyncHandler(async (_req, res) => {
    // TODO: Get public poll (no auth required)
    ApiResponseUtil.success(res, { message: 'Get public poll - not implemented yet' });
  })
);

export default router;
