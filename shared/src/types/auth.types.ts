import { z } from 'zod';
import { UserRole } from './common.types';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  tenantId: string;
  permissions: string[];
  isActive: boolean;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  tenantId: string;
  permissions: string[];
  iat: number;
  exp: number;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

export interface PasswordResetRequest {
  token: string;
  email: string;
  expiresAt: Date;
  isUsed: boolean;
}

export interface SessionInfo {
  id: string;
  userId: string;
  tenantId: string;
  ipAddress: string;
  userAgent: string;
  lastActivity: Date;
  isActive: boolean;
}

// Permission system
export interface PermissionCheck {
  resource: string;
  action: string;
  tenantId?: string;
  resourceId?: string;
}

export enum Resource {
  USERS = 'users',
  STUDENTS = 'students',
  CONTRACTS = 'contracts',
  HOURS = 'hours',
  BUDGETS = 'budgets',
  PAYMENTS = 'payments',
  REPORTS = 'reports',
  SETTINGS = 'settings'
}

export enum Action {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  APPROVE = 'approve',
  VALIDATE = 'validate',
  CERTIFY = 'certify',
  EXPORT = 'export'
}

// Validation schemas
export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  tenantId: z.string().uuid()
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  tenantId: z.string().uuid().optional()
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email(),
  tenantId: z.string().uuid().optional()
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8).max(128)
});

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1)
});

export type RegisterRequest = z.infer<typeof RegisterSchema>;
export type LoginRequest = z.infer<typeof LoginSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordSchema>;
export type RefreshTokenRequest = z.infer<typeof RefreshTokenSchema>;