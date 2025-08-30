import { z } from 'zod';
import { TenantBase, AuditFields } from './common.types';
export interface Budget extends TenantBase, AuditFields {
    id: string;
    name: string;
    code: string;
    academicYear: string;
    department: string;
    totalAmount: number;
    allocatedAmount: number;
    spentAmount: number;
    remainingAmount: number;
    isActive: boolean;
    startDate: Date;
    endDate: Date;
    ownerId: string;
    activityPlans: ActivityPlan[];
    owner: {
        firstName: string;
        lastName: string;
        email: string;
    };
}
export interface ActivityPlan extends TenantBase, AuditFields {
    id: string;
    budgetId: string;
    name: string;
    code: string;
    description?: string;
    allocatedAmount: number;
    spentAmount: number;
    maxStudents: number;
    currentStudents: number;
    hourlyRate: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    activities: Activity[];
}
export interface Activity extends TenantBase, AuditFields {
    id: string;
    activityPlanId: string;
    name: string;
    description?: string;
    type: ActivityType;
    hourlyRate: number;
    maxHoursPerStudent: number;
    totalAllocatedHours: number;
    usedHours: number;
    isActive: boolean;
}
export declare enum ActivityType {
    TEACHING = "TEACHING",
    TUTORING = "TUTORING",
    RESEARCH = "RESEARCH",
    ADMINISTRATIVE = "ADMINISTRATIVE",
    TECHNICAL_SUPPORT = "TECHNICAL_SUPPORT",
    EVENT_SUPPORT = "EVENT_SUPPORT",
    OTHER = "OTHER"
}
export interface BudgetAllocation extends TenantBase, AuditFields {
    id: string;
    budgetId: string;
    activityPlanId: string;
    amount: number;
    allocatedAt: Date;
    notes?: string;
}
export interface BudgetTracking {
    budgetId: string;
    monthYear: string;
    plannedSpend: number;
    actualSpend: number;
    variance: number;
    utilizationRate: number;
    activitiesBreakdown: ActivitySpend[];
}
export interface ActivitySpend {
    activityPlanId: string;
    activityName: string;
    allocatedAmount: number;
    spentAmount: number;
    studentCount: number;
    hoursLogged: number;
}
export declare const CreateBudgetSchema: z.ZodObject<{
    name: z.ZodString;
    code: z.ZodString;
    academicYear: z.ZodString;
    department: z.ZodString;
    totalAmount: z.ZodNumber;
    startDate: z.ZodString;
    endDate: z.ZodString;
    ownerId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code: string;
    startDate: string;
    endDate: string;
    department: string;
    academicYear: string;
    name: string;
    totalAmount: number;
    ownerId: string;
}, {
    code: string;
    startDate: string;
    endDate: string;
    department: string;
    academicYear: string;
    name: string;
    totalAmount: number;
    ownerId: string;
}>;
export declare const UpdateBudgetSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    code: z.ZodOptional<z.ZodString>;
    academicYear: z.ZodOptional<z.ZodString>;
    department: z.ZodOptional<z.ZodString>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    ownerId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    code?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    department?: string | undefined;
    academicYear?: string | undefined;
    name?: string | undefined;
    totalAmount?: number | undefined;
    ownerId?: string | undefined;
}, {
    code?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    department?: string | undefined;
    academicYear?: string | undefined;
    name?: string | undefined;
    totalAmount?: number | undefined;
    ownerId?: string | undefined;
}>;
export declare const CreateActivityPlanSchema: z.ZodObject<{
    budgetId: z.ZodString;
    name: z.ZodString;
    code: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    allocatedAmount: z.ZodNumber;
    maxStudents: z.ZodNumber;
    hourlyRate: z.ZodNumber;
    startDate: z.ZodString;
    endDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code: string;
    startDate: string;
    endDate: string;
    hourlyRate: number;
    name: string;
    budgetId: string;
    allocatedAmount: number;
    maxStudents: number;
    description?: string | undefined;
}, {
    code: string;
    startDate: string;
    endDate: string;
    hourlyRate: number;
    name: string;
    budgetId: string;
    allocatedAmount: number;
    maxStudents: number;
    description?: string | undefined;
}>;
export declare const UpdateActivityPlanSchema: z.ZodObject<Omit<{
    budgetId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    code: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    allocatedAmount: z.ZodOptional<z.ZodNumber>;
    maxStudents: z.ZodOptional<z.ZodNumber>;
    hourlyRate: z.ZodOptional<z.ZodNumber>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
}, "budgetId">, "strip", z.ZodTypeAny, {
    code?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    name?: string | undefined;
    allocatedAmount?: number | undefined;
    maxStudents?: number | undefined;
}, {
    code?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    name?: string | undefined;
    allocatedAmount?: number | undefined;
    maxStudents?: number | undefined;
}>;
export declare const CreateActivitySchema: z.ZodObject<{
    activityPlanId: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodNativeEnum<typeof ActivityType>;
    hourlyRate: z.ZodNumber;
    maxHoursPerStudent: z.ZodNumber;
    totalAllocatedHours: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    type: ActivityType;
    hourlyRate: number;
    activityPlanId: string;
    name: string;
    maxHoursPerStudent: number;
    totalAllocatedHours: number;
    description?: string | undefined;
}, {
    type: ActivityType;
    hourlyRate: number;
    activityPlanId: string;
    name: string;
    maxHoursPerStudent: number;
    totalAllocatedHours: number;
    description?: string | undefined;
}>;
export declare const UpdateActivitySchema: z.ZodObject<Omit<{
    activityPlanId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    type: z.ZodOptional<z.ZodNativeEnum<typeof ActivityType>>;
    hourlyRate: z.ZodOptional<z.ZodNumber>;
    maxHoursPerStudent: z.ZodOptional<z.ZodNumber>;
    totalAllocatedHours: z.ZodOptional<z.ZodNumber>;
}, "activityPlanId">, "strip", z.ZodTypeAny, {
    type?: ActivityType | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    name?: string | undefined;
    maxHoursPerStudent?: number | undefined;
    totalAllocatedHours?: number | undefined;
}, {
    type?: ActivityType | undefined;
    hourlyRate?: number | undefined;
    description?: string | undefined;
    name?: string | undefined;
    maxHoursPerStudent?: number | undefined;
    totalAllocatedHours?: number | undefined;
}>;
export type CreateBudgetRequest = z.infer<typeof CreateBudgetSchema>;
export type UpdateBudgetRequest = z.infer<typeof UpdateBudgetSchema>;
export type CreateActivityPlanRequest = z.infer<typeof CreateActivityPlanSchema>;
export type UpdateActivityPlanRequest = z.infer<typeof UpdateActivityPlanSchema>;
export type CreateActivityRequest = z.infer<typeof CreateActivitySchema>;
export type UpdateActivityRequest = z.infer<typeof UpdateActivitySchema>;
//# sourceMappingURL=budget.types.d.ts.map