"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenSchema = exports.ResetPasswordSchema = exports.ForgotPasswordSchema = exports.LoginSchema = exports.RegisterSchema = exports.Action = exports.Resource = void 0;
const zod_1 = require("zod");
var Resource;
(function (Resource) {
    Resource["USERS"] = "users";
    Resource["STUDENTS"] = "students";
    Resource["CONTRACTS"] = "contracts";
    Resource["HOURS"] = "hours";
    Resource["BUDGETS"] = "budgets";
    Resource["PAYMENTS"] = "payments";
    Resource["REPORTS"] = "reports";
    Resource["SETTINGS"] = "settings";
})(Resource || (exports.Resource = Resource = {}));
var Action;
(function (Action) {
    Action["CREATE"] = "create";
    Action["READ"] = "read";
    Action["UPDATE"] = "update";
    Action["DELETE"] = "delete";
    Action["APPROVE"] = "approve";
    Action["VALIDATE"] = "validate";
    Action["CERTIFY"] = "certify";
    Action["EXPORT"] = "export";
})(Action || (exports.Action = Action = {}));
// Validation schemas
exports.RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8).max(128),
    firstName: zod_1.z.string().min(1).max(100),
    lastName: zod_1.z.string().min(1).max(100),
    tenantId: zod_1.z.string().uuid()
});
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1),
    tenantId: zod_1.z.string().uuid().optional()
});
exports.ForgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    tenantId: zod_1.z.string().uuid().optional()
});
exports.ResetPasswordSchema = zod_1.z.object({
    token: zod_1.z.string().min(1),
    newPassword: zod_1.z.string().min(8).max(128)
});
exports.RefreshTokenSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(1)
});
//# sourceMappingURL=auth.types.js.map