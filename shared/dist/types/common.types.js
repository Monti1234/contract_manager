"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateRangeSchema = exports.PaginationSchema = exports.PaymentType = exports.HoursStatus = exports.DocumentType = exports.ContractStatus = exports.StudentCategory = exports.UserRole = void 0;
const zod_1 = require("zod");
// Common enums and types
var UserRole;
(function (UserRole) {
    UserRole["STUDENT"] = "STUDENT";
    UserRole["HR_MANAGER"] = "HR_MANAGER";
    UserRole["DEPARTMENT_MANAGER"] = "DEPARTMENT_MANAGER";
    UserRole["FINANCE_OFFICER"] = "FINANCE_OFFICER";
    UserRole["SYSTEM_ADMIN"] = "SYSTEM_ADMIN";
    UserRole["RAF"] = "RAF";
    UserRole["SUPERVISOR"] = "SUPERVISOR";
})(UserRole || (exports.UserRole = UserRole = {}));
var StudentCategory;
(function (StudentCategory) {
    StudentCategory["DOCTORAL"] = "DOCTORAL";
    StudentCategory["MASTERS"] = "MASTERS";
    StudentCategory["UNDERGRADUATE"] = "UNDERGRADUATE";
    StudentCategory["TUTOR"] = "TUTOR";
    StudentCategory["RESEARCH_ASSISTANT"] = "RESEARCH_ASSISTANT";
    StudentCategory["TEACHING_ASSISTANT"] = "TEACHING_ASSISTANT";
})(StudentCategory || (exports.StudentCategory = StudentCategory = {}));
var ContractStatus;
(function (ContractStatus) {
    ContractStatus["DRAFT"] = "DRAFT";
    ContractStatus["PENDING_APPROVAL"] = "PENDING_APPROVAL";
    ContractStatus["ACTIVE"] = "ACTIVE";
    ContractStatus["SUSPENDED"] = "SUSPENDED";
    ContractStatus["TERMINATED"] = "TERMINATED";
    ContractStatus["EXPIRED"] = "EXPIRED";
})(ContractStatus || (exports.ContractStatus = ContractStatus = {}));
var DocumentType;
(function (DocumentType) {
    DocumentType["ID_CARD"] = "ID_CARD";
    DocumentType["STUDENT_CARD"] = "STUDENT_CARD";
    DocumentType["TAX_FORM"] = "TAX_FORM";
    DocumentType["BANK_DETAILS"] = "BANK_DETAILS";
    DocumentType["CERTIFICATE"] = "CERTIFICATE";
    DocumentType["CONTRACT"] = "CONTRACT";
    DocumentType["AMENDMENT"] = "AMENDMENT";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
var HoursStatus;
(function (HoursStatus) {
    HoursStatus["PROVISIONAL"] = "PROVISIONAL";
    HoursStatus["COMPLETED"] = "COMPLETED";
    HoursStatus["CERTIFIED"] = "CERTIFIED";
    HoursStatus["IN_PAYMENT_PROCESS"] = "IN_PAYMENT_PROCESS";
    HoursStatus["PAID"] = "PAID";
    HoursStatus["REJECTED"] = "REJECTED";
})(HoursStatus || (exports.HoursStatus = HoursStatus = {}));
var PaymentType;
(function (PaymentType) {
    PaymentType["ADVANCE"] = "ADVANCE";
    PaymentType["BALANCE"] = "BALANCE";
    PaymentType["FINAL"] = "FINAL";
})(PaymentType || (exports.PaymentType = PaymentType = {}));
// Base schemas for validation
exports.PaginationSchema = zod_1.z.object({
    page: zod_1.z.number().min(1).default(1),
    limit: zod_1.z.number().min(1).max(100).default(20),
    sortBy: zod_1.z.string().optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc')
});
exports.DateRangeSchema = zod_1.z.object({
    startDate: zod_1.z.string().datetime().optional(),
    endDate: zod_1.z.string().datetime().optional()
});
//# sourceMappingURL=common.types.js.map