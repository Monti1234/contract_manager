import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/database';
import { config } from '../config';
import { CustomError } from './errorHandler';
import { JWTPayload, UserRole } from '@contract-manager/shared';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
    tenantId: string;
    permissions: string[];
  };
}

export async function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw new CustomError('Access token required', 401);
    }

    const decoded = jwt.verify(token, config.jwt.secret) as JWTPayload;

    // Verify user still exists and is active
    const user = await prisma.user.findFirst({
      where: {
        id: decoded.userId,
        isActive: true
      },
      include: {
        tenant: true,
        userPermissions: {
          include: {
            permission: true
          }
        }
      }
    });

    if (!user || !user.tenant.isActive) {
      throw new CustomError('Invalid or inactive user', 401);
    }

    // Extract permissions
    const permissions = user.userPermissions.map(up => 
      `${up.permission.resource}:${up.permission.action}`
    );

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role as UserRole,
      tenantId: user.tenantId,
      permissions
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(new CustomError('Invalid token', 401));
    } else if (error instanceof jwt.TokenExpiredError) {
      next(new CustomError('Token expired', 401));
    } else {
      next(error);
    }
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new CustomError('Authentication required', 401);
    }

    if (!roles.includes(req.user.role)) {
      throw new CustomError('Insufficient permissions', 403);
    }

    next();
  };
}

export function requirePermission(resource: string, action: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new CustomError('Authentication required', 401);
    }

    const permission = `${resource}:${action}`;
    const hasPermission = req.user.permissions.includes(permission) ||
                         req.user.permissions.includes(`${resource}:*`) ||
                         req.user.role === UserRole.SYSTEM_ADMIN;

    if (!hasPermission) {
      throw new CustomError(`Permission required: ${permission}`, 403);
    }

    next();
  };
}

export function requireOwnership(resourceField: string = 'studentId') {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    if (!req.user) {
      throw new CustomError('Authentication required', 401);
    }

    // System admins can access everything
    if (req.user.role === UserRole.SYSTEM_ADMIN) {
      return next();
    }

    // For students, check if they own the resource
    if (req.user.role === UserRole.STUDENT) {
      const student = await prisma.student.findFirst({
        where: {
          userId: req.user.id,
          tenantId: req.user.tenantId
        }
      });

      if (!student) {
        throw new CustomError('Student profile not found', 404);
      }

      const resourceId = req.params.id || req.body[resourceField];
      if (resourceId && resourceId !== student.id) {
        throw new CustomError('Access denied: insufficient permissions', 403);
      }
    }

    next();
  };
}

export function requireTenant(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    throw new CustomError('Authentication required', 401);
  }

  // Extract tenant from subdomain or header
  const host = req.get('host') || '';
  const subdomain = host.split('.')[0];
  const tenantHeader = req.get('x-tenant-id');

  // For development, allow localhost
  if (config.env === 'development' && (host.includes('localhost') || host.includes('127.0.0.1'))) {
    return next();
  }

  if (config.tenant.subdomainEnabled && subdomain !== req.user.tenantId) {
    throw new CustomError('Invalid tenant access', 403);
  }

  if (tenantHeader && tenantHeader !== req.user.tenantId) {
    throw new CustomError('Invalid tenant access', 403);
  }

  next();
}