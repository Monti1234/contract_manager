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
  ownerId: string; // RAF or Department Manager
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

export enum ActivityType {
  TEACHING = 'TEACHING',
  TUTORING = 'TUTORING',
  RESEARCH = 'RESEARCH',
  ADMINISTRATIVE = 'ADMINISTRATIVE',
  TECHNICAL_SUPPORT = 'TECHNICAL_SUPPORT',
  EVENT_SUPPORT = 'EVENT_SUPPORT',
  OTHER = 'OTHER'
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

// Validation schemas
export const CreateBudgetSchema = z.object({
  name: z.string().min(1).max(200),
  code: z.string().min(1).max(50),
  academicYear: z.string().regex(/^\d{4}-\d{4}$/),
  department: z.string().min(1).max(100),
  totalAmount: z.number().min(0),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  ownerId: z.string().uuid()
});

export const UpdateBudgetSchema = CreateBudgetSchema.partial();

export const CreateActivityPlanSchema = z.object({
  budgetId: z.string().uuid(),
  name: z.string().min(1).max(200),
  code: z.string().min(1).max(50),
  description: z.string().optional(),
  allocatedAmount: z.number().min(0),
  maxStudents: z.number().min(1),
  hourlyRate: z.number().min(0),
  startDate: z.string().datetime(),
  endDate: z.string().datetime()
});

export const UpdateActivityPlanSchema = CreateActivityPlanSchema.partial().omit({ budgetId: true });

export const CreateActivitySchema = z.object({
  activityPlanId: z.string().uuid(),
  name: z.string().min(1).max(200),
  description: z.string().optional(),
  type: z.nativeEnum(ActivityType),
  hourlyRate: z.number().min(0),
  maxHoursPerStudent: z.number().min(1),
  totalAllocatedHours: z.number().min(1)
});

export const UpdateActivitySchema = CreateActivitySchema.partial().omit({ activityPlanId: true });

export type CreateBudgetRequest = z.infer<typeof CreateBudgetSchema>;
export type UpdateBudgetRequest = z.infer<typeof UpdateBudgetSchema>;
export type CreateActivityPlanRequest = z.infer<typeof CreateActivityPlanSchema>;
export type UpdateActivityPlanRequest = z.infer<typeof UpdateActivityPlanSchema>;
export type CreateActivityRequest = z.infer<typeof CreateActivitySchema>;
export type UpdateActivityRequest = z.infer<typeof UpdateActivitySchema>;