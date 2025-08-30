import { z } from 'zod';
export declare enum UserRole {
    STUDENT = "STUDENT",
    HR_MANAGER = "HR_MANAGER",
    DEPARTMENT_MANAGER = "DEPARTMENT_MANAGER",
    FINANCE_OFFICER = "FINANCE_OFFICER",
    SYSTEM_ADMIN = "SYSTEM_ADMIN",
    RAF = "RAF",// Responsable Administratif et Financier
    SUPERVISOR = "SUPERVISOR"
}
export declare enum StudentCategory {
    DOCTORAL = "DOCTORAL",
    MASTERS = "MASTERS",
    UNDERGRADUATE = "UNDERGRADUATE",
    TUTOR = "TUTOR",
    RESEARCH_ASSISTANT = "RESEARCH_ASSISTANT",
    TEACHING_ASSISTANT = "TEACHING_ASSISTANT"
}
export declare enum ContractStatus {
    DRAFT = "DRAFT",
    PENDING_APPROVAL = "PENDING_APPROVAL",
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED",
    TERMINATED = "TERMINATED",
    EXPIRED = "EXPIRED"
}
export declare enum DocumentType {
    ID_CARD = "ID_CARD",
    STUDENT_CARD = "STUDENT_CARD",
    TAX_FORM = "TAX_FORM",
    BANK_DETAILS = "BANK_DETAILS",
    CERTIFICATE = "CERTIFICATE",
    CONTRACT = "CONTRACT",
    AMENDMENT = "AMENDMENT"
}
export declare enum HoursStatus {
    PROVISIONAL = "PROVISIONAL",
    COMPLETED = "COMPLETED",
    CERTIFIED = "CERTIFIED",
    IN_PAYMENT_PROCESS = "IN_PAYMENT_PROCESS",
    PAID = "PAID",
    REJECTED = "REJECTED"
}
export declare enum PaymentType {
    ADVANCE = "ADVANCE",
    BALANCE = "BALANCE",
    FINAL = "FINAL"
}
export declare const PaginationSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    sortBy?: string | undefined;
}, {
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export declare const DateRangeSchema: z.ZodObject<{
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    startDate?: string | undefined;
    endDate?: string | undefined;
}, {
    startDate?: string | undefined;
    endDate?: string | undefined;
}>;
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
export interface TenantBase {
    tenantId: string;
}
export interface AuditFields {
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy?: string;
}
//# sourceMappingURL=common.types.d.ts.map