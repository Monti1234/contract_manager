"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateActivitySchema = exports.CreateActivitySchema = exports.UpdateActivityPlanSchema = exports.CreateActivityPlanSchema = exports.UpdateBudgetSchema = exports.CreateBudgetSchema = exports.ActivityType = void 0;
const zod_1 = require("zod");
var ActivityType;
(function (ActivityType) {
    ActivityType["TEACHING"] = "TEACHING";
    ActivityType["TUTORING"] = "TUTORING";
    ActivityType["RESEARCH"] = "RESEARCH";
    ActivityType["ADMINISTRATIVE"] = "ADMINISTRATIVE";
    ActivityType["TECHNICAL_SUPPORT"] = "TECHNICAL_SUPPORT";
    ActivityType["EVENT_SUPPORT"] = "EVENT_SUPPORT";
    ActivityType["OTHER"] = "OTHER";
})(ActivityType || (exports.ActivityType = ActivityType = {}));
// Validation schemas
exports.CreateBudgetSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(200),
    code: zod_1.z.string().min(1).max(50),
    academicYear: zod_1.z.string().regex(/^\d{4}-\d{4}$/),
    department: zod_1.z.string().min(1).max(100),
    totalAmount: zod_1.z.number().min(0),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime(),
    ownerId: zod_1.z.string().uuid()
});
exports.UpdateBudgetSchema = exports.CreateBudgetSchema.partial();
exports.CreateActivityPlanSchema = zod_1.z.object({
    budgetId: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(1).max(200),
    code: zod_1.z.string().min(1).max(50),
    description: zod_1.z.string().optional(),
    allocatedAmount: zod_1.z.number().min(0),
    maxStudents: zod_1.z.number().min(1),
    hourlyRate: zod_1.z.number().min(0),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime()
});
exports.UpdateActivityPlanSchema = exports.CreateActivityPlanSchema.partial().omit({ budgetId: true });
exports.CreateActivitySchema = zod_1.z.object({
    activityPlanId: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().optional(),
    type: zod_1.z.nativeEnum(ActivityType),
    hourlyRate: zod_1.z.number().min(0),
    maxHoursPerStudent: zod_1.z.number().min(1),
    totalAllocatedHours: zod_1.z.number().min(1)
});
exports.UpdateActivitySchema = exports.CreateActivitySchema.partial().omit({ activityPlanId: true });
//# sourceMappingURL=budget.types.js.map