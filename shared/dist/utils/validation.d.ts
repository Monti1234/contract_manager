import { z } from 'zod';
export declare class ValidationError extends Error {
    errors: Record<string, string[]>;
    constructor(errors: Record<string, string[]>);
}
export declare function validateSchema<T>(schema: z.ZodSchema<T>, data: unknown): T;
export declare function validateEmail(email: string): boolean;
export declare function validateStudentId(studentId: string): boolean;
export declare function validateHours(hours: number): boolean;
export declare function validateMonthlyHours(totalHours: number, maxHours?: number): boolean;
export declare function validateAcademicYear(year: string): boolean;
export declare function validateDateRange(startDate: Date, endDate: Date): boolean;
//# sourceMappingURL=validation.d.ts.map