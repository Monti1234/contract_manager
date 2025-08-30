"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChangePasswordSchema = exports.LoginSchema = exports.UpdateUserSchema = exports.CreateUserSchema = void 0;
const zod_1 = require("zod");
const common_types_1 = require("./common.types");
// Validation schemas
exports.CreateUserSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    firstName: zod_1.z.string().min(1).max(100),
    lastName: zod_1.z.string().min(1).max(100),
    role: zod_1.z.nativeEnum(common_types_1.UserRole),
    phone: zod_1.z.string().optional(),
    department: zod_1.z.string().optional()
});
exports.UpdateUserSchema = exports.CreateUserSchema.partial().omit({ email: true });
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1)
});
exports.ChangePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1),
    newPassword: zod_1.z.string().min(8).max(128)
});
//# sourceMappingURL=user.types.js.map