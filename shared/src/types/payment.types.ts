import { z } from 'zod';
import { PaymentType, TenantBase, AuditFields } from './common.types';

export interface Payment extends TenantBase, AuditFields {
  id: string;
  studentId: string;
  contractId: string;
  batchId?: string;
  type: PaymentType;
  amount: number;
  monthYear: string; // Format: YYYY-MM
  description?: string;
  status: PaymentStatus;
  scheduledDate: Date;
  processedDate?: Date;
  processedBy?: string;
  referenceNumber?: string;
  exportedAt?: Date;
  exportedBy?: string;
  student: {
    firstName: string;
    lastName: string;
    studentId: string;
  };
}

export enum PaymentStatus {
  SCHEDULED = 'SCHEDULED',
  PROCESSING = 'PROCESSING',
  EXPORTED = 'EXPORTED',
  PAID = 'PAID',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

export interface PaymentBatch extends TenantBase, AuditFields {
  id: string;
  batchNumber: string;
  monthYear: string;
  totalAmount: number;
  paymentCount: number;
  status: PaymentBatchStatus;
  scheduledDate: Date;
  processedDate?: Date;
  processedBy?: string;
  exportedAt?: Date;
  exportedBy?: string;
  exportFormat: ExportFormat;
  payments: Payment[];
}

export enum PaymentBatchStatus {
  DRAFT = 'DRAFT',
  READY = 'READY',
  PROCESSING = 'PROCESSING',
  EXPORTED = 'EXPORTED',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export enum ExportFormat {
  CSV = 'CSV',
  XML = 'XML',
  JSON = 'JSON',
  SEPA = 'SEPA'
}

export interface AdvancePayment extends TenantBase, AuditFields {
  id: string;
  studentId: string;
  contractId: string;
  amount: number;
  percentage: number;
  monthYear: string;
  status: PaymentStatus;
  scheduledDate: Date;
  processedDate?: Date;
  remainingBalance: number;
}

export interface PaymentSummary {
  studentId: string;
  monthYear: string;
  totalEarned: number;
  advancePaid: number;
  balanceDue: number;
  totalPaid: number;
  paymentHistory: PaymentHistoryItem[];
}

export interface PaymentHistoryItem {
  id: string;
  type: PaymentType;
  amount: number;
  date: Date;
  status: PaymentStatus;
  referenceNumber?: string;
}

export interface PaymentExport {
  batchId: string;
  format: ExportFormat;
  fileName: string;
  fileSize: number;
  recordCount: number;
  exportedAt: Date;
  exportedBy: string;
}

// Validation schemas
export const CreatePaymentSchema = z.object({
  studentId: z.string().uuid(),
  contractId: z.string().uuid(),
  type: z.nativeEnum(PaymentType),
  amount: z.number().min(0),
  monthYear: z.string().regex(/^\d{4}-\d{2}$/),
  scheduledDate: z.string().datetime(),
  description: z.string().optional()
});

export const UpdatePaymentSchema = CreatePaymentSchema.partial().omit({ studentId: true, contractId: true });

export const CreatePaymentBatchSchema = z.object({
  monthYear: z.string().regex(/^\d{4}-\d{2}$/),
  scheduledDate: z.string().datetime(),
  paymentIds: z.array(z.string().uuid()),
  exportFormat: z.nativeEnum(ExportFormat)
});

export const ProcessPaymentBatchSchema = z.object({
  status: z.enum(['PROCESSING', 'EXPORTED', 'COMPLETED', 'FAILED']),
  notes: z.string().optional()
});

export const CreateAdvancePaymentSchema = z.object({
  studentId: z.string().uuid(),
  contractId: z.string().uuid(),
  percentage: z.number().min(0).max(100),
  monthYear: z.string().regex(/^\d{4}-\d{2}$/),
  scheduledDate: z.string().datetime()
});

export type CreatePaymentRequest = z.infer<typeof CreatePaymentSchema>;
export type UpdatePaymentRequest = z.infer<typeof UpdatePaymentSchema>;
export type CreatePaymentBatchRequest = z.infer<typeof CreatePaymentBatchSchema>;
export type ProcessPaymentBatchRequest = z.infer<typeof ProcessPaymentBatchSchema>;
export type CreateAdvancePaymentRequest = z.infer<typeof CreateAdvancePaymentSchema>;