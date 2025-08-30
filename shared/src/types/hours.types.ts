import { z } from 'zod';
import { HoursStatus, TenantBase, AuditFields } from './common.types';

export interface HoursEntry extends TenantBase, AuditFields {
  id: string;
  studentId: string;
  contractId: string;
  activityId: string;
  date: Date;
  hours: number;
  description?: string;
  status: HoursStatus;
  submittedAt?: Date;
  validatedBy?: string;
  validatedAt?: Date;
  certifiedBy?: string;
  certifiedAt?: Date;
  rejectionReason?: string;
  student: {
    firstName: string;
    lastName: string;
    studentId: string;
  };
  activity: {
    name: string;
    hourlyRate: number;
  };
}

export interface HoursValidation extends TenantBase, AuditFields {
  id: string;
  hoursEntryId: string;
  validatedBy: string;
  status: HoursStatus;
  notes?: string;
  validatedAt: Date;
  validator: {
    firstName: string;
    lastName: string;
    role: string;
  };
}

export interface HoursCertification extends TenantBase, AuditFields {
  id: string;
  batchId: string;
  studentId: string;
  monthYear: string; // Format: YYYY-MM
  totalHours: number;
  totalAmount: number;
  status: HoursStatus;
  certifiedBy?: string;
  certifiedAt?: Date;
  hoursEntries: HoursEntry[];
}

export interface MonthlyHoursSummary {
  studentId: string;
  monthYear: string;
  totalHours: number;
  maxAllowedHours: number;
  provisionalHours: number;
  completedHours: number;
  certifiedHours: number;
  paidHours: number;
  totalEarnings: number;
  activitiesBreakdown: ActivityHoursSummary[];
}

export interface ActivityHoursSummary {
  activityId: string;
  activityName: string;
  hours: number;
  hourlyRate: number;
  amount: number;
}

// Validation schemas
export const CreateHoursEntrySchema = z.object({
  contractId: z.string().uuid(),
  activityId: z.string().uuid(),
  date: z.string().datetime(),
  hours: z.number().min(0.25).max(12), // Quarter hour minimum, 12 hours maximum per day
  description: z.string().min(1).max(500).optional()
});

export const UpdateHoursEntrySchema = CreateHoursEntrySchema.partial();

export const ValidateHoursSchema = z.object({
  status: z.enum(['COMPLETED', 'REJECTED']),
  notes: z.string().optional()
});

export const CertifyHoursSchema = z.object({
  hoursEntryIds: z.array(z.string().uuid()),
  monthYear: z.string().regex(/^\d{4}-\d{2}$/),
  notes: z.string().optional()
});

export const BulkHoursEntrySchema = z.object({
  entries: z.array(CreateHoursEntrySchema)
});

export type CreateHoursEntryRequest = z.infer<typeof CreateHoursEntrySchema>;
export type UpdateHoursEntryRequest = z.infer<typeof UpdateHoursEntrySchema>;
export type ValidateHoursRequest = z.infer<typeof ValidateHoursSchema>;
export type CertifyHoursRequest = z.infer<typeof CertifyHoursSchema>;
export type BulkHoursEntryRequest = z.infer<typeof BulkHoursEntrySchema>;