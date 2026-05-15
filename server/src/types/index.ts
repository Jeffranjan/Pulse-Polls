import { Request } from 'express';
import { JWTPayload } from '../utils/jwt.js';

export interface AuthenticatedRequest extends Request {
  user?: JWTPayload;
}
