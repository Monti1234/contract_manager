import { z } from 'zod';
import { PaymentType, TenantBase, AuditFields } from './common.types';
export interface Payment extends TenantBase, AuditFields {
    id: string;
    studentId: string;
    contractId: string;
    batchId?: string;
    type: PaymentType;
    amount: number;
    monthYear: string;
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
export declare enum PaymentStatus {
    SCHEDULED = "SCHEDULED",
    PROCESSING = "PROCESSING",
    EXPORTED = "EXPORTED",
    PAID = "PAID",
    FAILED = "FAILED",
    CANCELLED = "CANCELLED"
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
export declare enum PaymentBatchStatus {
    DRAFT = "DRAFT",
    READY = "READY",
    PROCESSING = "PROCESSING",
    EXPORTED = "EXPORTED",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED"
}
export declare enum ExportFormat {
    CSV = "CSV",
    XML = "XML",
    JSON = "JSON",
    SEPA = "SEPA"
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
export declare const CreatePaymentSchema: z.ZodObject<{
    studentId: z.ZodString;
    contractId: z.ZodString;
    type: z.ZodNativeEnum<typeof PaymentType>;
    amount: z.ZodNumber;
    monthYear: z.ZodString;
    scheduledDate: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: PaymentType;
    studentId: string;
    contractId: string;
    monthYear: string;
    amount: number;
    scheduledDate: string;
    description?: string | undefined;
}, {
    type: PaymentType;
    studentId: string;
    contractId: string;
    monthYear: string;
    amount: number;
    scheduledDate: string;
    description?: string | undefined;
}>;
export declare const UpdatePaymentSchema: z.ZodObject<Omit<{
    studentId: z.ZodOptional<z.ZodString>;
    contractId: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodNativeEnum<typeof PaymentType>>;
    amount: z.ZodOptional<z.ZodNumber>;
    monthYear: z.ZodOptional<z.ZodString>;
    scheduledDate: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "studentId" | "contractId">, "strip", z.ZodTypeAny, {
    type?: PaymentType | undefined;
    description?: string | undefined;
    monthYear?: string | undefined;
    amount?: number | undefined;
    scheduledDate?: string | undefined;
}, {
    type?: PaymentType | undefined;
    description?: string | undefined;
    monthYear?: string | undefined;
    amount?: number | undefined;
    scheduledDate?: string | undefined;
}>;
export declare const CreatePaymentBatchSchema: z.ZodObject<{
    monthYear: z.ZodString;
    scheduledDate: z.ZodString;
    paymentIds: z.ZodArray<z.ZodString, "many">;
    exportFormat: z.ZodNativeEnum<typeof ExportFormat>;
}, "strip", z.ZodTypeAny, {
    monthYear: string;
    scheduledDate: string;
    paymentIds: string[];
    exportFormat: ExportFormat;
}, {
    monthYear: string;
    scheduledDate: string;
    paymentIds: string[];
    exportFormat: ExportFormat;
}>;
export declare const ProcessPaymentBatchSchema: z.ZodObject<{
    status: z.ZodEnum<["PROCESSING", "EXPORTED", "COMPLETED", "FAILED"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "COMPLETED" | "PROCESSING" | "EXPORTED" | "FAILED";
    notes?: string | undefined;
}, {
    status: "COMPLETED" | "PROCESSING" | "EXPORTED" | "FAILED";
    notes?: string | undefined;
}>;
export declare const CreateAdvancePaymentSchema: z.ZodObject<{
    studentId: z.ZodString;
    contractId: z.ZodString;
    percentage: z.ZodNumber;
    monthYear: z.ZodString;
    scheduledDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    studentId: string;
    contractId: string;
    monthYear: string;
    scheduledDate: string;
    percentage: number;
}, {
    studentId: string;
    contractId: string;
    monthYear: string;
    scheduledDate: string;
    percentage: number;
}>;
export type CreatePaymentRequest = z.infer<typeof CreatePaymentSchema>;
export type UpdatePaymentRequest = z.infer<typeof UpdatePaymentSchema>;
export type CreatePaymentBatchRequest = z.infer<typeof CreatePaymentBatchSchema>;
export type ProcessPaymentBatchRequest = z.infer<typeof ProcessPaymentBatchSchema>;
export type CreateAdvancePaymentRequest = z.infer<typeof CreateAdvancePaymentSchema>;
//# sourceMappingURL=payment.types.d.ts.map