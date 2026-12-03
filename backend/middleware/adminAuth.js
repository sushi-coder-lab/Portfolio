import crypto from 'crypto';
import { ApiError } from './errorMiddleware.js';

/**
 * Timing-safe admin authorization middleware for future admin dashboard endpoints.
 * Requires ADMIN_API_KEY to be configured in environment variables and provided via
 * Authorization: Bearer <key> header.
 */
export const requireAdminAuth = (req, _res, next) => {
  const configuredKey = process.env.ADMIN_API_KEY;

  if (!configuredKey || configuredKey.length < 24) {
    return next(
      new ApiError(503, 'Admin module is not configured on this server.')
    );
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Authentication required.'));
  }

  const providedKey = authHeader.slice(7).trim();
  const expectedBuf = Buffer.from(configuredKey, 'utf8');
  const providedBuf = Buffer.from(providedKey, 'utf8');

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return next(new ApiError(403, 'Invalid credentials.'));
  }

  return next();
};
