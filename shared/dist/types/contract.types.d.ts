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
export declare enum AmendmentType {
    HOURS_CHANGE = "HOURS_CHANGE",
    RATE_CHANGE = "RATE_CHANGE",
    PERIOD_EXTENSION = "PERIOD_EXTENSION",
    ACTIVITY_CHANGE = "ACTIVITY_CHANGE",
    SUSPENSION = "SUSPENSION",
    TERMINATION = "TERMINATION"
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
export declare const CreateContractSchema: z.ZodObject<{
    studentId: z.ZodString;
    startDate: z.ZodString;
    endDate: z.ZodString;
    maxHours: z.ZodNumber;
    hourlyRate: z.ZodNumber;
    description: z.ZodOptional<z.ZodString>;
    terms: z.ZodOptional<z.ZodString>;
    activities: z.ZodArray<z.ZodObject<{
        activityPlanId: z.ZodString;
        allocatedHours: z.ZodNumber;
        hourlyRate: z.ZodNumber;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }, {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    startDate: string;
    endDate: string;
    studentId: string;
    maxHours: number;
    hourlyRate: number;
    activities: {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }[];
    description?: string | undefined;
    terms?: string | undefined;
}, {
    startDate: string;
    endDate: string;
    studentId: string;
    maxHours: number;
    hourlyRate: number;
    activities: {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }[];
    description?: string | undefined;
    terms?: string | undefined;
}>;
export declare const UpdateContractSchema: z.ZodObject<Omit<{
    studentId: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    maxHours: z.ZodOptional<z.ZodNumber>;
    hourlyRate: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    terms: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    activities: z.ZodOptional<z.ZodArray<z.ZodObject<{
        activityPlanId: z.ZodString;
        allocatedHours: z.ZodNumber;
        hourlyRate: z.ZodNumber;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }, {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }>, "many">>;
}, "studentId">, "strip", z.ZodTypeAny, {
    startDate?: string | undefined;
    endDate?: string | undefined;
    maxHours?: number | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    terms?: string | undefined;
    activities?: {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }[] | undefined;
}, {
    startDate?: string | undefined;
    endDate?: string | undefined;
    maxHours?: number | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    terms?: string | undefined;
    activities?: {
        hourlyRate: number;
        activityPlanId: string;
        allocatedHours: number;
        description?: string | undefined;
    }[] | undefined;
}>;
export declare const CreateAmendmentSchema: z.ZodObject<{
    type: z.ZodNativeEnum<typeof AmendmentType>;
    description: z.ZodString;
    changes: z.ZodRecord<z.ZodString, z.ZodAny>;
    effectiveDate: z.ZodString;
    reason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: AmendmentType;
    description: string;
    changes: Record<string, any>;
    effectiveDate: string;
    reason?: string | undefined;
}, {
    type: AmendmentType;
    description: string;
    changes: Record<string, any>;
    effectiveDate: string;
    reason?: string | undefined;
}>;
export declare const ApproveContractSchema: z.ZodObject<{
    status: z.ZodEnum<["ACTIVE", "REJECTED"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "ACTIVE" | "REJECTED";
    notes?: string | undefined;
}, {
    status: "ACTIVE" | "REJECTED";
    notes?: string | undefined;
}>;
export type CreateContractRequest = z.infer<typeof CreateContractSchema>;
export type UpdateContractRequest = z.infer<typeof UpdateContractSchema>;
export type CreateAmendmentRequest = z.infer<typeof CreateAmendmentSchema>;
export type ApproveContractRequest = z.infer<typeof ApproveContractSchema>;
//# sourceMappingURL=contract.types.d.ts.map