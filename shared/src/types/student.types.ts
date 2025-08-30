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

// Validation schemas
export const CreateStudentProfileSchema = z.object({
  userId: z.string().uuid(),
  studentId: z.string().min(1).max(50),
  category: z.nativeEnum(StudentCategory),
  academicYear: z.string().regex(/^\d{4}-\d{4}$/),
  program: z.string().optional(),
  yearOfStudy: z.number().min(1).max(10).optional(),
  supervisor: z.string().optional()
});

export const UpdateStudentProfileSchema = CreateStudentProfileSchema.partial().omit({ userId: true });

export const UploadDocumentSchema = z.object({
  type: z.nativeEnum(DocumentType),
  fileName: z.string().min(1),
  fileSize: z.number().min(1),
  mimeType: z.string().min(1)
});

export const ValidateDocumentSchema = z.object({
  isValidated: z.boolean(),
  validationNotes: z.string().optional()
});

export const BlockStudentSchema = z.object({
  isBlocked: z.boolean(),
  blockReason: z.string().optional()
});

export type CreateStudentProfileRequest = z.infer<typeof CreateStudentProfileSchema>;
export type UpdateStudentProfileRequest = z.infer<typeof UpdateStudentProfileSchema>;
export type UploadDocumentRequest = z.infer<typeof UploadDocumentSchema>;
export type ValidateDocumentRequest = z.infer<typeof ValidateDocumentSchema>;
export type BlockStudentRequest = z.infer<typeof BlockStudentSchema>;