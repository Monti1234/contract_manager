"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BulkHoursEntrySchema = exports.CertifyHoursSchema = exports.ValidateHoursSchema = exports.UpdateHoursEntrySchema = exports.CreateHoursEntrySchema = void 0;
const zod_1 = require("zod");
// Validation schemas
exports.CreateHoursEntrySchema = zod_1.z.object({
    contractId: zod_1.z.string().uuid(),
    activityId: zod_1.z.string().uuid(),
    date: zod_1.z.string().datetime(),
    hours: zod_1.z.number().min(0.25).max(12), // Quarter hour minimum, 12 hours maximum per day
    description: zod_1.z.string().min(1).max(500).optional()
});
exports.UpdateHoursEntrySchema = exports.CreateHoursEntrySchema.partial();
exports.ValidateHoursSchema = zod_1.z.object({
    status: zod_1.z.enum(['COMPLETED', 'REJECTED']),
    notes: zod_1.z.string().optional()
});
exports.CertifyHoursSchema = zod_1.z.object({
    hoursEntryIds: zod_1.z.array(zod_1.z.string().uuid()),
    monthYear: zod_1.z.string().regex(/^\d{4}-\d{2}$/),
    notes: zod_1.z.string().optional()
});
exports.BulkHoursEntrySchema = zod_1.z.object({
    entries: zod_1.z.array(exports.CreateHoursEntrySchema)
});
//# sourceMappingURL=hours.types.js.map