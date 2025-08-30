import { z } from 'zod';
import { UserRole, TenantBase, AuditFields } from './common.types';
export interface User extends TenantBase, AuditFields {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isActive: boolean;
    lastLoginAt?: Date;
    profilePicture?: string;
    phone?: string;
    department?: string;
    permissions: Permission[];
}
export interface Permission {
    id: string;
    name: string;
    resource: string;
    action: string;
    description?: string;
}
export interface Tenant {
    id: string;
    name: string;
    domain: string;
    isActive: boolean;
    settings: TenantSettings;
    createdAt: Date;
    updatedAt: Date;
}
export interface TenantSettings {
    maxMonthlyHours: number;
    advancePaymentPercentage: number;
    paymentCycle: 'MONTHLY' | 'QUARTERLY';
    requireDocumentValidation: boolean;
    autoApproveContracts: boolean;
    integrations: {
        ldap?: LDAPConfig;
        sso?: SSOConfig;
        erp?: ERPConfig;
    };
}
export interface LDAPConfig {
    enabled: boolean;
    server: string;
    baseDN: string;
    userFilter: string;
}
export interface SSOConfig {
    enabled: boolean;
    provider: 'SAML' | 'OIDC';
    issuer: string;
    clientId: string;
}
export interface ERPConfig {
    enabled: boolean;
    type: 'SAP' | 'ORACLE' | 'CUSTOM';
    apiEndpoint: string;
    credentials: string;
}
export declare const CreateUserSchema: z.ZodObject<{
    email: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    role: z.ZodNativeEnum<typeof UserRole>;
    phone: z.ZodOptional<z.ZodString>;
    department: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phone?: string | undefined;
    department?: string | undefined;
}, {
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phone?: string | undefined;
    department?: string | undefined;
}>;
export declare const UpdateUserSchema: z.ZodObject<Omit<{
    email: z.ZodOptional<z.ZodString>;
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
    role: z.ZodOptional<z.ZodNativeEnum<typeof UserRole>>;
    phone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    department: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "email">, "strip", z.ZodTypeAny, {
    firstName?: string | undefined;
    lastName?: string | undefined;
    role?: UserRole | undefined;
    phone?: string | undefined;
    department?: string | undefined;
}, {
    firstName?: string | undefined;
    lastName?: string | undefined;
    role?: UserRole | undefined;
    phone?: string | undefined;
    department?: string | undefined;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const ChangePasswordSchema: z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    currentPassword: string;
    newPassword: string;
}, {
    currentPassword: string;
    newPassword: string;
}>;
export type CreateUserRequest = z.infer<typeof CreateUserSchema>;
export type UpdateUserRequest = z.infer<typeof UpdateUserSchema>;
export type LoginRequest = z.infer<typeof LoginSchema>;
export type ChangePasswordRequest = z.infer<typeof ChangePasswordSchema>;
//# sourceMappingURL=user.types.d.ts.map