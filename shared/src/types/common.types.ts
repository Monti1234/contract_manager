import { z } from 'zod';

// Common enums and types
export enum UserRole {
  STUDENT = 'STUDENT',
  HR_MANAGER = 'HR_MANAGER',
  DEPARTMENT_MANAGER = 'DEPARTMENT_MANAGER',
  FINANCE_OFFICER = 'FINANCE_OFFICER',
  SYSTEM_ADMIN = 'SYSTEM_ADMIN',
  RAF = 'RAF', // Responsable Administratif et Financier
  SUPERVISOR = 'SUPERVISOR'
}

export enum StudentCategory {
  DOCTORAL = 'DOCTORAL',
  MASTERS = 'MASTERS',
  UNDERGRADUATE = 'UNDERGRADUATE',
  TUTOR = 'TUTOR',
  RESEARCH_ASSISTANT = 'RESEARCH_ASSISTANT',
  TEACHING_ASSISTANT = 'TEACHING_ASSISTANT'
}

export enum ContractStatus {
  DRAFT = 'DRAFT',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  TERMINATED = 'TERMINATED',
  EXPIRED = 'EXPIRED'
}

export enum DocumentType {
  ID_CARD = 'ID_CARD',
  STUDENT_CARD = 'STUDENT_CARD',
  TAX_FORM = 'TAX_FORM',
  BANK_DETAILS = 'BANK_DETAILS',
  CERTIFICATE = 'CERTIFICATE',
  CONTRACT = 'CONTRACT',
  AMENDMENT = 'AMENDMENT'
}

export enum HoursStatus {
  PROVISIONAL = 'PROVISIONAL',
  COMPLETED = 'COMPLETED',
  CERTIFIED = 'CERTIFIED',
  IN_PAYMENT_PROCESS = 'IN_PAYMENT_PROCESS',
  PAID = 'PAID',
  REJECTED = 'REJECTED'
}

export enum PaymentType {
  ADVANCE = 'ADVANCE',
  BALANCE = 'BALANCE',
  FINAL = 'FINAL'
}

// Base schemas for validation
export const PaginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});

export const DateRangeSchema = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

export type Pagination = z.infer<typeof PaginationSchema>;
export type DateRange = z.infer<typeof DateRangeSchema>;

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

// Multi-tenant base interface
export interface TenantBase {
  tenantId: string;
}

// Audit fields
export interface AuditFields {
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy?: string;
}