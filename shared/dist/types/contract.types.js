"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApproveContractSchema = exports.CreateAmendmentSchema = exports.UpdateContractSchema = exports.CreateContractSchema = exports.AmendmentType = void 0;
const zod_1 = require("zod");
var AmendmentType;
(function (AmendmentType) {
    AmendmentType["HOURS_CHANGE"] = "HOURS_CHANGE";
    AmendmentType["RATE_CHANGE"] = "RATE_CHANGE";
    AmendmentType["PERIOD_EXTENSION"] = "PERIOD_EXTENSION";
    AmendmentType["ACTIVITY_CHANGE"] = "ACTIVITY_CHANGE";
    AmendmentType["SUSPENSION"] = "SUSPENSION";
    AmendmentType["TERMINATION"] = "TERMINATION";
})(AmendmentType || (exports.AmendmentType = AmendmentType = {}));
// Validation schemas
exports.CreateContractSchema = zod_1.z.object({
    studentId: zod_1.z.string().uuid(),
    startDate: zod_1.z.string().datetime(),
    endDate: zod_1.z.string().datetime(),
    maxHours: zod_1.z.number().min(1).max(1000),
    hourlyRate: zod_1.z.number().min(0),
    description: zod_1.z.string().optional(),
    terms: zod_1.z.string().optional(),
    activities: zod_1.z.array(zod_1.z.object({
        activityPlanId: zod_1.z.string().uuid(),
        allocatedHours: zod_1.z.number().min(1),
        hourlyRate: zod_1.z.number().min(0),
        description: zod_1.z.string().optional()
    }))
});
exports.UpdateContractSchema = exports.CreateContractSchema.partial().omit({ studentId: true });
exports.CreateAmendmentSchema = zod_1.z.object({
    type: zod_1.z.nativeEnum(AmendmentType),
    description: zod_1.z.string().min(1),
    changes: zod_1.z.record(zod_1.z.any()),
    effectiveDate: zod_1.z.string().datetime(),
    reason: zod_1.z.string().optional()
});
exports.ApproveContractSchema = zod_1.z.object({
    status: zod_1.z.enum(['ACTIVE', 'REJECTED']),
    notes: zod_1.z.string().optional()
});
//# sourceMappingURL=contract.types.js.map