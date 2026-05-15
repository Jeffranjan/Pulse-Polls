import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { ApiResponseUtil } from '../../utils/response.js';

const router = Router();

// POST /api/v1/auth/register
router.post(
  '/register',
  asyncHandler(async (_req, res) => {
    // TODO: Implement user registration
    ApiResponseUtil.success(res, { message: 'Registration endpoint - not implemented yet' });
  })
);

// POST /api/v1/auth/login
router.post(
  '/login',
  asyncHandler(async (_req, res) => {
    // TODO: Implement user login
    ApiResponseUtil.success(res, { message: 'Login endpoint - not implemented yet' });
  })
);

// POST /api/v1/auth/logout
router.post(
  '/logout',
  asyncHandler(async (_req, res) => {
    // TODO: Implement user logout
    ApiResponseUtil.success(res, { message: 'Logout endpoint - not implemented yet' });
  })
);

// GET /api/v1/auth/me
router.get(
  '/me',
  asyncHandler(async (_req, res) => {
    // TODO: Get current user
    ApiResponseUtil.success(res, { message: 'Get current user - not implemented yet' });
  })
);

// POST /api/v1/auth/refresh
router.post(
  '/refresh',
  asyncHandler(async (_req, res) => {
    // TODO: Refresh access token
    ApiResponseUtil.success(res, { message: 'Refresh token endpoint - not implemented yet' });
  })
);

export default router;
