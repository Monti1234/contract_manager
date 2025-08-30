import { z } from 'zod';
import { ContractStatus, TenantBase, AuditFields } from './common.types';

export interface Contract extends TenantBase, AuditFields {
  id: string;
  studentId: string;
  contractNumber: string;
  status: ContractStatus;
  startDate: Date;
  endDate: Date;
  maxHours: number;
  hourlyRate: number;
  totalBudget: number;
  description?: string;
  terms?: string;
  activities: ContractActivity[];
  amendments: ContractAmendment[];
  approvedBy?: string;
  approvedAt?: Date;
  signedAt?: Date;
  student: {
    firstName: string;
    lastName: string;
    studentId: string;
    category: string;
  };
}

export interface ContractActivity {
  id: string;
  contractId: string;
  activityPlanId: string;
  name: string;
  allocatedHours: number;
  hourlyRate: number;
  description?: string;
  activityPlan: {
    name: string;
    department: string;
    budgetCode: string;
  };
}

export interface ContractAmendment extends TenantBase, AuditFields {
  id: string;
  contractId: string;
  amendmentNumber: string;
  type: AmendmentType;
  description: string;
  changes: Record<string, any>;
  effectiveDate: Date;
  status: ContractStatus;
  approvedBy?: string;
  approvedAt?: Date;
  reason?: string;
}

export enum AmendmentType {
  HOURS_CHANGE = 'HOURS_CHANGE',
  RATE_CHANGE = 'RATE_CHANGE',
  PERIOD_EXTENSION = 'PERIOD_EXTENSION',
  ACTIVITY_CHANGE = 'ACTIVITY_CHANGE',
  SUSPENSION = 'SUSPENSION',
  TERMINATION = 'TERMINATION'
}

export interface ContractTemplate extends TenantBase, AuditFields {
  id: string;
  name: string;
  category: string;
  defaultHourlyRate: number;
  defaultMaxHours: number;
  standardTerms: string;
  isActive: boolean;
}

// Validation schemas
export const CreateContractSchema = z.object({
  studentId: z.string().uuid(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  maxHours: z.number().min(1).max(1000),
  hourlyRate: z.number().min(0),
  description: z.string().optional(),
  terms: z.string().optional(),
  activities: z.array(z.object({
    activityPlanId: z.string().uuid(),
    allocatedHours: z.number().min(1),
    hourlyRate: z.number().min(0),
    description: z.string().optional()
  }))
});

export const UpdateContractSchema = CreateContractSchema.partial().omit({ studentId: true });

export const CreateAmendmentSchema = z.object({
  type: z.nativeEnum(AmendmentType),
  description: z.string().min(1),
  changes: z.record(z.any()),
  effectiveDate: z.string().datetime(),
  reason: z.string().optional()
});

export const ApproveContractSchema = z.object({
  status: z.enum(['ACTIVE', 'REJECTED']),
  notes: z.string().optional()
});

export type CreateContractRequest = z.infer<typeof CreateContractSchema>;
export type UpdateContractRequest = z.infer<typeof UpdateContractSchema>;
export type CreateAmendmentRequest = z.infer<typeof CreateAmendmentSchema>;
export type ApproveContractRequest = z.infer<typeof ApproveContractSchema>;