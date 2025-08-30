"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationError = void 0;
exports.validateSchema = validateSchema;
exports.validateEmail = validateEmail;
exports.validateStudentId = validateStudentId;
exports.validateHours = validateHours;
exports.validateMonthlyHours = validateMonthlyHours;
exports.validateAcademicYear = validateAcademicYear;
exports.validateDateRange = validateDateRange;
class ValidationError extends Error {
    constructor(errors) {
        super('Validation failed');
        this.errors = errors;
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
function validateSchema(schema, data) {
    const result = schema.safeParse(data);
    if (!result.success) {
        const errors = {};
        result.error.errors.forEach((error) => {
            const path = error.path.join('.');
            if (!errors[path]) {
                errors[path] = [];
            }
            errors[path].push(error.message);
        });
        throw new ValidationError(errors);
    }
    return result.data;
}
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
function validateStudentId(studentId) {
    // Student ID format: 8-10 alphanumeric characters
    const studentIdRegex = /^[A-Z0-9]{8,10}$/;
    return studentIdRegex.test(studentId);
}
function validateHours(hours) {
    return hours >= 0.25 && hours <= 12 && hours % 0.25 === 0;
}
function validateMonthlyHours(totalHours, maxHours = 67) {
    return totalHours <= maxHours;
}
function validateAcademicYear(year) {
    const yearRegex = /^\d{4}-\d{4}$/;
    if (!yearRegex.test(year))
        return false;
    const [startYear, endYear] = year.split('-').map(Number);
    return endYear === startYear + 1;
}
function validateDateRange(startDate, endDate) {
    return startDate < endDate;
}
//# sourceMappingURL=validation.js.map