import { z } from 'zod';

export class ValidationError extends Error {
  constructor(public errors: Record<string, string[]>) {
    super('Validation failed');
    this.name = 'ValidationError';
  }
}

export function validateSchema<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const errors: Record<string, string[]> = {};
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

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateStudentId(studentId: string): boolean {
  // Student ID format: 8-10 alphanumeric characters
  const studentIdRegex = /^[A-Z0-9]{8,10}$/;
  return studentIdRegex.test(studentId);
}

export function validateHours(hours: number): boolean {
  return hours >= 0.25 && hours <= 12 && hours % 0.25 === 0;
}

export function validateMonthlyHours(totalHours: number, maxHours: number = 67): boolean {
  return totalHours <= maxHours;
}

export function validateAcademicYear(year: string): boolean {
  const yearRegex = /^\d{4}-\d{4}$/;
  if (!yearRegex.test(year)) return false;
  
  const [startYear, endYear] = year.split('-').map(Number);
  return endYear === startYear + 1;
}

export function validateDateRange(startDate: Date, endDate: Date): boolean {
  return startDate < endDate;
}