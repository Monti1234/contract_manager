import { prisma } from '../config/database';
import { CustomError } from '../middleware/errorHandler';
import { deleteFile } from '../middleware/upload';
import {
  StudentProfile,
  CreateStudentProfileRequest,
  UpdateStudentProfileRequest,
  BlockStudentRequest,
  UploadDocumentRequest,
  ValidateDocumentRequest,
  StudentDocument,
  StudentDossier,
  Pagination,
  PaginatedResponse,
  AuthUser,
  UserRole,
  DocumentType
} from '@contract-manager/shared';

export class StudentService {
  async createStudent(
    tenantId: string, 
    data: CreateStudentProfileRequest, 
    createdBy: string
  ): Promise<StudentProfile> {
    // Check if student ID already exists in this tenant
    const existingStudent = await prisma.student.findFirst({
      where: {
        tenantId,
        studentId: data.studentId
      }
    });

    if (existingStudent) {
      throw new CustomError('Student with this student ID already exists', 409);
    }

    // Verify user exists and doesn't already have a student profile
    const user = await prisma.user.findFirst({
      where: {
        id: data.userId,
        tenantId,
        student: null // No existing student profile
      }
    });

    if (!user) {
      throw new CustomError('User not found or already has a student profile', 400);
    }

    // Create student profile
    const student = await prisma.student.create({
      data: {
        tenantId,
        userId: data.userId,
        studentId: data.studentId,
        category: data.category,
        academicYear: data.academicYear,
        program: data.program,
        yearOfStudy: data.yearOfStudy,
        supervisor: data.supervisor
      },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
            phone: true
          }
        }
      }
    });

    // Create initial dossier
    await prisma.studentDossier.create({
      data: {
        tenantId,
        studentId: student.id,
        requiredDocuments: [
          DocumentType.ID_CARD,
          DocumentType.STUDENT_CARD,
          DocumentType.BANK_DETAILS
        ]
      }
    });

    return this.mapToStudentProfile(student);
  }

  async getStudents(
    tenantId: string,
    pagination: Pagination,
    filters: {
      search?: string;
      category?: string;
      department?: string;
      isBlocked?: boolean;
    },
    user: AuthUser
  ): Promise<PaginatedResponse<StudentProfile>> {
    const where: any = { tenantId };

    // Apply filters
    if (filters.search) {
      where.OR = [
        { user: { firstName: { contains: filters.search, mode: 'insensitive' } } },
        { user: { lastName: { contains: filters.search, mode: 'insensitive' } } },
        { studentId: { contains: filters.search, mode: 'insensitive' } }
      ];
    }

    if (filters.category) {
      where.category = filters.category;
    }

    if (filters.department) {
      where.user = { department: filters.department };
    }

    if (filters.isBlocked !== undefined) {
      where.isBlocked = filters.isBlocked;
    }

    // Apply role-based filtering
    if (user.role === UserRole.DEPARTMENT_MANAGER || user.role === UserRole.RAF) {
      const userRecord = await prisma.user.findUnique({
        where: { id: user.id }
      });
      if (userRecord?.department) {
        where.user = { ...where.user, department: userRecord.department };
      }
    } else if (user.role === UserRole.STUDENT) {
      where.userId = user.id;
    }

    const [students, total] = await Promise.all([
      prisma.student.findMany({
        where,
        include: {
          user: {
            select: {
              email: true,
              firstName: true,
              lastName: true,
              phone: true
            }
          }
        },
        orderBy: {
          [pagination.sortBy || 'createdAt']: pagination.sortOrder
        },
        skip: (pagination.page - 1) * pagination.limit,
        take: pagination.limit
      }),
      prisma.student.count({ where })
    ]);

    return {
      data: students.map(this.mapToStudentProfile),
      meta: {
        total,
        page: pagination.page,
        limit: pagination.limit,
        totalPages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async getStudent(tenantId: string, studentId: string, user: AuthUser): Promise<StudentProfile> {
    const where: any = { id: studentId, tenantId };

    // Apply role-based access control
    if (user.role === UserRole.STUDENT) {
      where.userId = user.id;
    } else if (user.role === UserRole.DEPARTMENT_MANAGER || user.role === UserRole.RAF) {
      const userRecord = await prisma.user.findUnique({
        where: { id: user.id }
      });
      if (userRecord?.department) {
        where.user = { department: userRecord.department };
      }
    }

    const student = await prisma.student.findFirst({
      where,
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
            phone: true
          }
        }
      }
    });

    if (!student) {
      throw new CustomError('Student not found', 404);
    }

    return this.mapToStudentProfile(student);
  }

  async updateStudent(
    tenantId: string,
    studentId: string,
    data: UpdateStudentProfileRequest,
    updatedBy: string
  ): Promise<StudentProfile> {
    const student = await prisma.student.findFirst({
      where: { id: studentId, tenantId }
    });

    if (!student) {
      throw new CustomError('Student not found', 404);
    }

    // Check if student is blocked
    if (student.isBlocked) {
      throw new CustomError('Cannot update blocked student profile', 400);
    }

    const updatedStudent = await prisma.student.update({
      where: { id: studentId },
      data: {
        ...data,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
            phone: true
          }
        }
      }
    });

    return this.mapToStudentProfile(updatedStudent);
  }

  async blockStudent(
    tenantId: string,
    studentId: string,
    data: BlockStudentRequest,
    blockedBy: string
  ): Promise<void> {
    const student = await prisma.student.findFirst({
      where: { id: studentId, tenantId }
    });

    if (!student) {
      throw new CustomError('Student not found', 404);
    }

    await prisma.student.update({
      where: { id: studentId },
      data: {
        isBlocked: data.isBlocked,
        blockReason: data.isBlocked ? data.blockReason : null,
        updatedAt: new Date()
      }
    });

    // If blocking, also suspend any active contracts
    if (data.isBlocked) {
      await prisma.contract.updateMany({
        where: {
          studentId,
          status: 'ACTIVE'
        },
        data: {
          status: 'SUSPENDED'
        }
      });
    }
  }

  async uploadDocument(
    tenantId: string,
    studentId: string,
    data: UploadDocumentRequest,
    filePath: string,
    uploadedBy: string
  ): Promise<StudentDocument> {
    const student = await prisma.student.findFirst({
      where: { id: studentId, tenantId }
    });

    if (!student) {
      // Clean up uploaded file
      await deleteFile(filePath);
      throw new CustomError('Student not found', 404);
    }

    try {
      const document = await prisma.document.create({
        data: {
          tenantId,
          studentId,
          type: data.type,
          fileName: data.fileName,
          filePath,
          fileSize: data.fileSize,
          mimeType: data.mimeType
        }
      });

      // Update dossier completion percentage
      await this.updateDossierCompletion(tenantId, studentId);

      return {
        id: document.id,
        studentId: document.studentId,
        type: document.type as any,
        fileName: document.fileName,
        filePath: document.filePath,
        fileSize: document.fileSize,
        mimeType: document.mimeType,
        isValidated: document.isValidated,
        validatedBy: document.validatedBy || undefined,
        validatedAt: document.validatedAt || undefined,
        validationNotes: document.validationNotes || undefined,
        expiresAt: document.expiresAt || undefined,
        tenantId: document.tenantId,
        createdAt: document.createdAt,
        updatedAt: document.updatedAt,
        createdBy: uploadedBy,
        updatedBy: undefined
      };
    } catch (error) {
      // Clean up uploaded file on error
      await deleteFile(filePath);
      throw error;
    }
  }

  async validateDocument(
    tenantId: string,
    documentId: string,
    data: ValidateDocumentRequest,
    validatedBy: string
  ): Promise<StudentDocument> {
    const document = await prisma.document.findFirst({
      where: { id: documentId, tenantId }
    });

    if (!document) {
      throw new CustomError('Document not found', 404);
    }

    const updatedDocument = await prisma.document.update({
      where: { id: documentId },
      data: {
        isValidated: data.isValidated,
        validatedBy: data.isValidated ? validatedBy : null,
        validatedAt: data.isValidated ? new Date() : null,
        validationNotes: data.validationNotes
      }
    });

    // Update dossier completion percentage
    await this.updateDossierCompletion(tenantId, document.studentId);

    return {
      id: updatedDocument.id,
      studentId: updatedDocument.studentId,
      type: updatedDocument.type as any,
      fileName: updatedDocument.fileName,
      filePath: updatedDocument.filePath,
      fileSize: updatedDocument.fileSize,
      mimeType: updatedDocument.mimeType,
      isValidated: updatedDocument.isValidated,
      validatedBy: updatedDocument.validatedBy || undefined,
      validatedAt: updatedDocument.validatedAt || undefined,
      validationNotes: updatedDocument.validationNotes || undefined,
      expiresAt: updatedDocument.expiresAt || undefined,
      tenantId: updatedDocument.tenantId,
      createdAt: updatedDocument.createdAt,
      updatedAt: updatedDocument.updatedAt,
      createdBy: '',
      updatedBy: validatedBy
    };
  }

  async getDocuments(tenantId: string, studentId: string, user: AuthUser): Promise<StudentDocument[]> {
    // Check access permissions
    if (user.role === UserRole.STUDENT) {
      const student = await prisma.student.findFirst({
        where: { id: studentId, userId: user.id, tenantId }
      });
      if (!student) {
        throw new CustomError('Access denied', 403);
      }
    }

    const documents = await prisma.document.findMany({
      where: { studentId, tenantId },
      orderBy: { createdAt: 'desc' }
    });

    return documents.map(doc => ({
      id: doc.id,
      studentId: doc.studentId,
      type: doc.type as any,
      fileName: doc.fileName,
      filePath: doc.filePath,
      fileSize: doc.fileSize,
      mimeType: doc.mimeType,
      isValidated: doc.isValidated,
      validatedBy: doc.validatedBy || undefined,
      validatedAt: doc.validatedAt || undefined,
      validationNotes: doc.validationNotes || undefined,
      expiresAt: doc.expiresAt || undefined,
      tenantId: doc.tenantId,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      createdBy: '',
      updatedBy: undefined
    }));
  }

  async getDossier(tenantId: string, studentId: string, user: AuthUser): Promise<StudentDossier> {
    // Check access permissions
    if (user.role === UserRole.STUDENT) {
      const student = await prisma.student.findFirst({
        where: { id: studentId, userId: user.id, tenantId }
      });
      if (!student) {
        throw new CustomError('Access denied', 403);
      }
    }

    const dossier = await prisma.studentDossier.findFirst({
      where: { studentId, tenantId }
    });

    if (!dossier) {
      throw new CustomError('Dossier not found', 404);
    }

    const documents = await prisma.document.findMany({
      where: { studentId, tenantId },
      orderBy: { createdAt: 'desc' }
    });

    return {
      id: dossier.id,
      studentId: dossier.studentId,
      isValidated: dossier.isValidated,
      validatedBy: dossier.validatedBy || undefined,
      validatedAt: dossier.validatedAt || undefined,
      completionPercentage: dossier.completionPercentage,
      requiredDocuments: dossier.requiredDocuments as DocumentType[],
      submittedDocuments: documents.map(doc => ({
        id: doc.id,
        studentId: doc.studentId,
        type: doc.type as any,
        fileName: doc.fileName,
        filePath: doc.filePath,
        fileSize: doc.fileSize,
        mimeType: doc.mimeType,
        isValidated: doc.isValidated,
        validatedBy: doc.validatedBy || undefined,
        validatedAt: doc.validatedAt || undefined,
        validationNotes: doc.validationNotes || undefined,
        expiresAt: doc.expiresAt || undefined,
        tenantId: doc.tenantId,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
        createdBy: '',
        updatedBy: undefined
      })),
      validationNotes: dossier.validationNotes || undefined,
      tenantId: dossier.tenantId,
      createdAt: dossier.createdAt,
      updatedAt: dossier.updatedAt,
      createdBy: '',
      updatedBy: undefined
    };
  }

  private async updateDossierCompletion(tenantId: string, studentId: string): Promise<void> {
    const dossier = await prisma.studentDossier.findFirst({
      where: { studentId, tenantId }
    });

    if (!dossier) return;

    const requiredDocuments = dossier.requiredDocuments as DocumentType[];
    const submittedDocuments = await prisma.document.findMany({
      where: { studentId, tenantId, isValidated: true }
    });

    const submittedTypes = submittedDocuments.map(doc => doc.type);
    const completedCount = requiredDocuments.filter(type => 
      submittedTypes.includes(type as any)
    ).length;

    const completionPercentage = Math.round((completedCount / requiredDocuments.length) * 100);

    await prisma.studentDossier.update({
      where: { id: dossier.id },
      data: {
        completionPercentage,
        isValidated: completionPercentage === 100
      }
    });

    // Update student profile completion percentage
    await prisma.student.update({
      where: { id: studentId },
      data: { dossierCompletionPercentage: completionPercentage }
    });
  }

  private mapToStudentProfile(student: any): StudentProfile {
    return {
      id: student.id,
      userId: student.userId,
      studentId: student.studentId,
      category: student.category,
      academicYear: student.academicYear,
      program: student.program,
      yearOfStudy: student.yearOfStudy,
      supervisor: student.supervisor,
      isBlocked: student.isBlocked,
      blockReason: student.blockReason,
      dossierCompletionPercentage: student.dossierCompletionPercentage,
      user: {
        email: student.user.email,
        firstName: student.user.firstName,
        lastName: student.user.lastName,
        phone: student.user.phone
      },
      tenantId: student.tenantId,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt,
      createdBy: '',
      updatedBy: undefined
    };
  }
}