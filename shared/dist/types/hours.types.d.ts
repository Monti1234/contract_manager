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
    monthYear: string;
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
export declare const CreateHoursEntrySchema: z.ZodObject<{
    contractId: z.ZodString;
    activityId: z.ZodString;
    date: z.ZodString;
    hours: z.ZodNumber;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    date: string;
    contractId: string;
    activityId: string;
    hours: number;
    description?: string | undefined;
}, {
    date: string;
    contractId: string;
    activityId: string;
    hours: number;
    description?: string | undefined;
}>;
export declare const UpdateHoursEntrySchema: z.ZodObject<{
    contractId: z.ZodOptional<z.ZodString>;
    activityId: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
    hours: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    date?: string | undefined;
    description?: string | undefined;
    contractId?: string | undefined;
    activityId?: string | undefined;
    hours?: number | undefined;
}, {
    date?: string | undefined;
    description?: string | undefined;
    contractId?: string | undefined;
    activityId?: string | undefined;
    hours?: number | undefined;
}>;
export declare const ValidateHoursSchema: z.ZodObject<{
    status: z.ZodEnum<["COMPLETED", "REJECTED"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "COMPLETED" | "REJECTED";
    notes?: string | undefined;
}, {
    status: "COMPLETED" | "REJECTED";
    notes?: string | undefined;
}>;
export declare const CertifyHoursSchema: z.ZodObject<{
    hoursEntryIds: z.ZodArray<z.ZodString, "many">;
    monthYear: z.ZodString;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    hoursEntryIds: string[];
    monthYear: string;
    notes?: string | undefined;
}, {
    hoursEntryIds: string[];
    monthYear: string;
    notes?: string | undefined;
}>;
export declare const BulkHoursEntrySchema: z.ZodObject<{
    entries: z.ZodArray<z.ZodObject<{
        contractId: z.ZodString;
        activityId: z.ZodString;
        date: z.ZodString;
        hours: z.ZodNumber;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        date: string;
        contractId: string;
        activityId: string;
        hours: number;
        description?: string | undefined;
    }, {
        date: string;
        contractId: string;
        activityId: string;
        hours: number;
        description?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    entries: {
        date: string;
        contractId: string;
        activityId: string;
        hours: number;
        description?: string | undefined;
    }[];
}, {
    entries: {
        date: string;
        contractId: string;
        activityId: string;
        hours: number;
        description?: string | undefined;
    }[];
}>;
export type CreateHoursEntryRequest = z.infer<typeof CreateHoursEntrySchema>;
export type UpdateHoursEntryRequest = z.infer<typeof UpdateHoursEntrySchema>;
export type ValidateHoursRequest = z.infer<typeof ValidateHoursSchema>;
export type CertifyHoursRequest = z.infer<typeof CertifyHoursSchema>;
export type BulkHoursEntryRequest = z.infer<typeof BulkHoursEntrySchema>;
//# sourceMappingURL=hours.types.d.ts.map