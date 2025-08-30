import { z } from 'zod';
import { StudentCategory, DocumentType, TenantBase, AuditFields } from './common.types';
export interface StudentProfile extends TenantBase, AuditFields {
    id: string;
    userId: string;
    studentId: string;
    category: StudentCategory;
    academicYear: string;
    program?: string;
    yearOfStudy?: number;
    supervisor?: string;
    isBlocked: boolean;
    blockReason?: string;
    dossierCompletionPercentage: number;
    user: {
        email: string;
        firstName: string;
        lastName: string;
        phone?: string;
    };
}
export interface StudentDocument extends TenantBase, AuditFields {
    id: string;
    studentId: string;
    type: DocumentType;
    fileName: string;
    filePath: string;
    fileSize: number;
    mimeType: string;
    isValidated: boolean;
    validatedBy?: string;
    validatedAt?: Date;
    validationNotes?: string;
    expiresAt?: Date;
}
export interface StudentDossier extends TenantBase, AuditFields {
    id: string;
    studentId: string;
    isValidated: boolean;
    validatedBy?: string;
    validatedAt?: Date;
    completionPercentage: number;
    requiredDocuments: DocumentType[];
    submittedDocuments: StudentDocument[];
    validationNotes?: string;
}
export interface StudentActivity extends TenantBase, AuditFields {
    id: string;
    studentId: string;
    activityPlanId: string;
    name: string;
    description?: string;
    startDate: Date;
    endDate: Date;
    maxHours: number;
    hourlyRate: number;
    isActive: boolean;
}
export declare const CreateStudentProfileSchema: z.ZodObject<{
    userId: z.ZodString;
    studentId: z.ZodString;
    category: z.ZodNativeEnum<typeof StudentCategory>;
    academicYear: z.ZodString;
    program: z.ZodOptional<z.ZodString>;
    yearOfStudy: z.ZodOptional<z.ZodNumber>;
    supervisor: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    userId: string;
    studentId: string;
    category: StudentCategory;
    academicYear: string;
    program?: string | undefined;
    yearOfStudy?: number | undefined;
    supervisor?: string | undefined;
}, {
    userId: string;
    studentId: string;
    category: StudentCategory;
    academicYear: string;
    program?: string | undefined;
    yearOfStudy?: number | undefined;
    supervisor?: string | undefined;
}>;
export declare const UpdateStudentProfileSchema: z.ZodObject<Omit<{
    userId: z.ZodOptional<z.ZodString>;
    studentId: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodNativeEnum<typeof StudentCategory>>;
    academicYear: z.ZodOptional<z.ZodString>;
    program: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    yearOfStudy: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    supervisor: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "userId">, "strip", z.ZodTypeAny, {
    studentId?: string | undefined;
    category?: StudentCategory | undefined;
    academicYear?: string | undefined;
    program?: string | undefined;
    yearOfStudy?: number | undefined;
    supervisor?: string | undefined;
}, {
    studentId?: string | undefined;
    category?: StudentCategory | undefined;
    academicYear?: string | undefined;
    program?: string | undefined;
    yearOfStudy?: number | undefined;
    supervisor?: string | undefined;
}>;
export declare const UploadDocumentSchema: z.ZodObject<{
    type: z.ZodNativeEnum<typeof DocumentType>;
    fileName: z.ZodString;
    fileSize: z.ZodNumber;
    mimeType: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: DocumentType;
    fileName: string;
    fileSize: number;
    mimeType: string;
}, {
    type: DocumentType;
    fileName: string;
    fileSize: number;
    mimeType: string;
}>;
export declare const ValidateDocumentSchema: z.ZodObject<{
    isValidated: z.ZodBoolean;
    validationNotes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    isValidated: boolean;
    validationNotes?: string | undefined;
}, {
    isValidated: boolean;
    validationNotes?: string | undefined;
}>;
export declare const BlockStudentSchema: z.ZodObject<{
    isBlocked: z.ZodBoolean;
    blockReason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    isBlocked: boolean;
    blockReason?: string | undefined;
}, {
    isBlocked: boolean;
    blockReason?: string | undefined;
}>;
export type CreateStudentProfileRequest = z.infer<typeof CreateStudentProfileSchema>;
export type UpdateStudentProfileRequest = z.infer<typeof UpdateStudentProfileSchema>;
export type UploadDocumentRequest = z.infer<typeof UploadDocumentSchema>;
export type ValidateDocumentRequest = z.infer<typeof ValidateDocumentSchema>;
export type BlockStudentRequest = z.infer<typeof BlockStudentSchema>;
//# sourceMappingURL=student.types.d.ts.map