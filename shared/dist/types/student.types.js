"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockStudentSchema = exports.ValidateDocumentSchema = exports.UploadDocumentSchema = exports.UpdateStudentProfileSchema = exports.CreateStudentProfileSchema = void 0;
const zod_1 = require("zod");
const common_types_1 = require("./common.types");
// Validation schemas
exports.CreateStudentProfileSchema = zod_1.z.object({
    userId: zod_1.z.string().uuid(),
    studentId: zod_1.z.string().min(1).max(50),
    category: zod_1.z.nativeEnum(common_types_1.StudentCategory),
    academicYear: zod_1.z.string().regex(/^\d{4}-\d{4}$/),
    program: zod_1.z.string().optional(),
    yearOfStudy: zod_1.z.number().min(1).max(10).optional(),
    supervisor: zod_1.z.string().optional()
});
exports.UpdateStudentProfileSchema = exports.CreateStudentProfileSchema.partial().omit({ userId: true });
exports.UploadDocumentSchema = zod_1.z.object({
    type: zod_1.z.nativeEnum(common_types_1.DocumentType),
    fileName: zod_1.z.string().min(1),
    fileSize: zod_1.z.number().min(1),
    mimeType: zod_1.z.string().min(1)
});
exports.ValidateDocumentSchema = zod_1.z.object({
    isValidated: zod_1.z.boolean(),
    validationNotes: zod_1.z.string().optional()
});
exports.BlockStudentSchema = zod_1.z.object({
    isBlocked: zod_1.z.boolean(),
    blockReason: zod_1.z.string().optional()
});
//# sourceMappingURL=student.types.js.map