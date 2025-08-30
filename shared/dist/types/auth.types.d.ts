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
export interface PermissionCheck {
    resource: string;
    action: string;
    tenantId?: string;
    resourceId?: string;
}
export declare enum Resource {
    USERS = "users",
    STUDENTS = "students",
    CONTRACTS = "contracts",
    HOURS = "hours",
    BUDGETS = "budgets",
    PAYMENTS = "payments",
    REPORTS = "reports",
    SETTINGS = "settings"
}
export declare enum Action {
    CREATE = "create",
    READ = "read",
    UPDATE = "update",
    DELETE = "delete",
    APPROVE = "approve",
    VALIDATE = "validate",
    CERTIFY = "certify",
    EXPORT = "export"
}
export declare const RegisterSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    tenantId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    tenantId: string;
}, {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    tenantId: string;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    tenantId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    tenantId?: string | undefined;
}, {
    email: string;
    password: string;
    tenantId?: string | undefined;
}>;
export declare const ForgotPasswordSchema: z.ZodObject<{
    email: z.ZodString;
    tenantId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    tenantId?: string | undefined;
}, {
    email: string;
    tenantId?: string | undefined;
}>;
export declare const ResetPasswordSchema: z.ZodObject<{
    token: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    newPassword: string;
    token: string;
}, {
    newPassword: string;
    token: string;
}>;
export declare const RefreshTokenSchema: z.ZodObject<{
    refreshToken: z.ZodString;
}, "strip", z.ZodTypeAny, {
    refreshToken: string;
}, {
    refreshToken: string;
}>;
export type RegisterRequest = z.infer<typeof RegisterSchema>;
export type LoginRequest = z.infer<typeof LoginSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordSchema>;
export type RefreshTokenRequest = z.infer<typeof RefreshTokenSchema>;
//# sourceMappingURL=auth.types.d.ts.map