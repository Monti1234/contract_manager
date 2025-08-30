import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { prisma } from '../config/database';
import { config } from '../config';
import { CustomError } from '../middleware/errorHandler';
import { EmailService } from './email.service';
import {
  LoginRequest,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  AuthResponse,
  RefreshTokenResponse,
  JWTPayload,
  AuthUser,
  UserRole
} from '@contract-manager/shared';

export class AuthService {
  private emailService = new EmailService();

  async register(data: RegisterRequest): Promise<AuthResponse> {
    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        email: data.email,
        tenantId: data.tenantId
      }
    });

    if (existingUser) {
      throw new CustomError('User already exists with this email', 409);
    }

    // Verify tenant exists and is active
    const tenant = await prisma.tenant.findFirst({
      where: {
        id: data.tenantId,
        isActive: true
      }
    });

    if (!tenant) {
      throw new CustomError('Invalid or inactive tenant', 400);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        role: UserRole.STUDENT, // Default role, can be changed by admin
        tenantId: data.tenantId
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

    // Generate tokens
    const tokens = await this.generateTokens(user);

    return {
      user: this.mapToAuthUser(user),
      ...tokens
    };
  }

  async login(data: LoginRequest, ipAddress: string, userAgent: string): Promise<AuthResponse> {
    // Find user by email and tenant
    const user = await prisma.user.findFirst({
      where: {
        email: data.email,
        ...(data.tenantId && { tenantId: data.tenantId }),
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

    if (!user) {
      throw new CustomError('Invalid credentials', 401);
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(data.password, user.passwordHash);
    if (!isValidPassword) {
      throw new CustomError('Invalid credentials', 401);
    }

    // Check if tenant is active
    if (!user.tenant.isActive) {
      throw new CustomError('Account temporarily unavailable', 401);
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    // Create session
    await prisma.session.create({
      data: {
        userId: user.id,
        ipAddress,
        userAgent,
        isActive: true
      }
    });

    // Generate tokens
    const tokens = await this.generateTokens(user);

    return {
      user: this.mapToAuthUser(user),
      ...tokens
    };
  }

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    // Verify refresh token
    const tokenRecord = await prisma.refreshToken.findFirst({
      where: {
        token: refreshToken,
        isRevoked: false,
        expiresAt: {
          gt: new Date()
        }
      },
      include: {
        user: {
          include: {
            tenant: true,
            userPermissions: {
              include: {
                permission: true
              }
            }
          }
        }
      }
    });

    if (!tokenRecord || !tokenRecord.user.isActive || !tokenRecord.user.tenant.isActive) {
      throw new CustomError('Invalid or expired refresh token', 401);
    }

    // Generate new access token
    const permissions = tokenRecord.user.userPermissions.map(up => 
      `${up.permission.resource}:${up.permission.action}`
    );

    const payload: JWTPayload = {
      userId: tokenRecord.user.id,
      email: tokenRecord.user.email,
      role: tokenRecord.user.role as UserRole,
      tenantId: tokenRecord.user.tenantId,
      permissions,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (15 * 60) // 15 minutes
    };

    const accessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.accessTokenExpiry
    });

    return {
      accessToken,
      expiresIn: 15 * 60 // 15 minutes in seconds
    };
  }

  async logout(userId: string, refreshToken?: string): Promise<void> {
    const promises = [
      // Deactivate sessions
      prisma.session.updateMany({
        where: { userId },
        data: { isActive: false }
      })
    ];

    // Revoke specific refresh token if provided
    if (refreshToken) {
      promises.push(
        prisma.refreshToken.updateMany({
          where: {
            userId,
            token: refreshToken
          },
          data: { isRevoked: true }
        })
      );
    } else {
      // Revoke all refresh tokens
      promises.push(
        prisma.refreshToken.updateMany({
          where: { userId },
          data: { isRevoked: true }
        })
      );
    }

    await Promise.all(promises);
  }

  async forgotPassword(data: ForgotPasswordRequest): Promise<void> {
    const user = await prisma.user.findFirst({
      where: {
        email: data.email,
        ...(data.tenantId && { tenantId: data.tenantId }),
        isActive: true
      }
    });

    if (!user) {
      // Don't reveal if user exists
      return;
    }

    // Invalidate existing reset tokens
    await prisma.passwordReset.updateMany({
      where: {
        userId: user.id,
        isUsed: false
      },
      data: { isUsed: true }
    });

    // Create new reset token
    const resetToken = uuidv4();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.passwordReset.create({
      data: {
        userId: user.id,
        token: resetToken,
        expiresAt
      }
    });

    // Send reset email
    await this.emailService.sendPasswordResetEmail(user.email, resetToken);
  }

  async resetPassword(data: ResetPasswordRequest): Promise<void> {
    const resetRecord = await prisma.passwordReset.findFirst({
      where: {
        token: data.token,
        isUsed: false,
        expiresAt: {
          gt: new Date()
        }
      },
      include: {
        user: true
      }
    });

    if (!resetRecord) {
      throw new CustomError('Invalid or expired reset token', 400);
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(data.newPassword, 12);

    // Update password and mark token as used
    await Promise.all([
      prisma.user.update({
        where: { id: resetRecord.userId },
        data: { passwordHash }
      }),
      prisma.passwordReset.update({
        where: { id: resetRecord.id },
        data: { isUsed: true }
      }),
      // Revoke all existing refresh tokens
      prisma.refreshToken.updateMany({
        where: { userId: resetRecord.userId },
        data: { isRevoked: true }
      })
    ]);
  }

  async changePassword(userId: string, data: ChangePasswordRequest): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      throw new CustomError('User not found', 404);
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(data.currentPassword, user.passwordHash);
    if (!isValidPassword) {
      throw new CustomError('Invalid current password', 400);
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(data.newPassword, 12);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash }
    });

    // Revoke all existing refresh tokens except current session
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { isRevoked: true }
    });
  }

  async getProfile(userId: string): Promise<AuthUser> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        tenant: true,
        userPermissions: {
          include: {
            permission: true
          }
        },
        student: true
      }
    });

    if (!user) {
      throw new CustomError('User not found', 404);
    }

    return this.mapToAuthUser(user);
  }

  private async generateTokens(user: any): Promise<Omit<AuthResponse, 'user'>> {
    const permissions = user.userPermissions.map((up: any) => 
      `${up.permission.resource}:${up.permission.action}`
    );

    const payload: JWTPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
      permissions,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (15 * 60) // 15 minutes
    };

    const accessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.accessTokenExpiry
    });

    const refreshToken = jwt.sign(
      { userId: user.id },
      config.jwt.refreshSecret,
      { expiresIn: config.jwt.refreshTokenExpiry }
    );

    // Store refresh token
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt
      }
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: 15 * 60 // 15 minutes in seconds
    };
  }

  private mapToAuthUser(user: any): AuthUser {
    const permissions = user.userPermissions?.map((up: any) => 
      `${up.permission.resource}:${up.permission.action}`
    ) || [];

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      tenantId: user.tenantId,
      permissions,
      isActive: user.isActive
    };
  }
}