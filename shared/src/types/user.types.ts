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
  credentials: string; // encrypted
}

// Validation schemas
export const CreateUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  role: z.nativeEnum(UserRole),
  phone: z.string().optional(),
  department: z.string().optional()
});

export const UpdateUserSchema = CreateUserSchema.partial().omit({ email: true });

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(128)
});

export type CreateUserRequest = z.infer<typeof CreateUserSchema>;
export type UpdateUserRequest = z.infer<typeof UpdateUserSchema>;
export type ChangePasswordRequest = z.infer<typeof ChangePasswordSchema>;