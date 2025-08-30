"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAdvancePaymentSchema = exports.ProcessPaymentBatchSchema = exports.CreatePaymentBatchSchema = exports.UpdatePaymentSchema = exports.CreatePaymentSchema = exports.ExportFormat = exports.PaymentBatchStatus = exports.PaymentStatus = void 0;
const zod_1 = require("zod");
const common_types_1 = require("./common.types");
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["SCHEDULED"] = "SCHEDULED";
    PaymentStatus["PROCESSING"] = "PROCESSING";
    PaymentStatus["EXPORTED"] = "EXPORTED";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["FAILED"] = "FAILED";
    PaymentStatus["CANCELLED"] = "CANCELLED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var PaymentBatchStatus;
(function (PaymentBatchStatus) {
    PaymentBatchStatus["DRAFT"] = "DRAFT";
    PaymentBatchStatus["READY"] = "READY";
    PaymentBatchStatus["PROCESSING"] = "PROCESSING";
    PaymentBatchStatus["EXPORTED"] = "EXPORTED";
    PaymentBatchStatus["COMPLETED"] = "COMPLETED";
    PaymentBatchStatus["FAILED"] = "FAILED";
})(PaymentBatchStatus || (exports.PaymentBatchStatus = PaymentBatchStatus = {}));
var ExportFormat;
(function (ExportFormat) {
    ExportFormat["CSV"] = "CSV";
    ExportFormat["XML"] = "XML";
    ExportFormat["JSON"] = "JSON";
    ExportFormat["SEPA"] = "SEPA";
})(ExportFormat || (exports.ExportFormat = ExportFormat = {}));
// Validation schemas
exports.CreatePaymentSchema = zod_1.z.object({
    studentId: zod_1.z.string().uuid(),
    contractId: zod_1.z.string().uuid(),
    type: zod_1.z.nativeEnum(common_types_1.PaymentType),
    amount: zod_1.z.number().min(0),
    monthYear: zod_1.z.string().regex(/^\d{4}-\d{2}$/),
    scheduledDate: zod_1.z.string().datetime(),
    description: zod_1.z.string().optional()
});
exports.UpdatePaymentSchema = exports.CreatePaymentSchema.partial().omit({ studentId: true, contractId: true });
exports.CreatePaymentBatchSchema = zod_1.z.object({
    monthYear: zod_1.z.string().regex(/^\d{4}-\d{2}$/),
    scheduledDate: zod_1.z.string().datetime(),
    paymentIds: zod_1.z.array(zod_1.z.string().uuid()),
    exportFormat: zod_1.z.nativeEnum(ExportFormat)
});
exports.ProcessPaymentBatchSchema = zod_1.z.object({
    status: zod_1.z.enum(['PROCESSING', 'EXPORTED', 'COMPLETED', 'FAILED']),
    notes: zod_1.z.string().optional()
});
exports.CreateAdvancePaymentSchema = zod_1.z.object({
    studentId: zod_1.z.string().uuid(),
    contractId: zod_1.z.string().uuid(),
    percentage: zod_1.z.number().min(0).max(100),
    monthYear: zod_1.z.string().regex(/^\d{4}-\d{2}$/),
    scheduledDate: zod_1.z.string().datetime()
});
//# sourceMappingURL=payment.types.js.map