import { Request, Response } from 'express';
import { StudentService } from '../services/student.service';
import { 
  CreateStudentProfileRequest,
  UpdateStudentProfileRequest,
  BlockStudentRequest,
  UploadDocumentRequest,
  ValidateDocumentRequest,
  validateSchema,
  CreateStudentProfileSchema,
  UpdateStudentProfileSchema,
  BlockStudentSchema,
  UploadDocumentSchema,
  ValidateDocumentSchema,
  PaginationSchema
} from '@contract-manager/shared';
import { AuthenticatedRequest } from '../middleware/auth';
import { getFileInfo } from '../middleware/upload';

export class StudentController {
  private studentService = new StudentService();

  async getStudents(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const pagination = validateSchema(PaginationSchema, {
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    });

    const filters = {
      search: req.query.search as string,
      category: req.query.category as string,
      department: req.query.department as string,
      isBlocked: req.query.isBlocked === 'true'
    };

    const result = await this.studentService.getStudents(
      req.user.tenantId,
      pagination,
      filters,
      req.user
    );

    res.json({
      success: true,
      data: result.data,
      meta: result.meta
    });
  }

  async createStudent(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const data = validateSchema(CreateStudentProfileSchema, req.body);
    const student = await this.studentService.createStudent(req.user.tenantId, data, req.user.id);

    res.status(201).json({
      success: true,
      message: 'Student profile created successfully',
      data: student
    });
  }

  async getStudent(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const student = await this.studentService.getStudent(req.user.tenantId, id, req.user);

    res.json({
      success: true,
      data: student
    });
  }

  async updateStudent(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const data = validateSchema(UpdateStudentProfileSchema, req.body);
    const student = await this.studentService.updateStudent(req.user.tenantId, id, data, req.user.id);

    res.json({
      success: true,
      message: 'Student profile updated successfully',
      data: student
    });
  }

  async blockStudent(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const data = validateSchema(BlockStudentSchema, req.body);
    await this.studentService.blockStudent(req.user.tenantId, id, data, req.user.id);

    res.json({
      success: true,
      message: `Student ${data.isBlocked ? 'blocked' : 'unblocked'} successfully`
    });
  }

  async getDocuments(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const documents = await this.studentService.getDocuments(req.user.tenantId, id, req.user);

    res.json({
      success: true,
      data: documents
    });
  }

  async uploadDocument(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const file = req.file;

    if (!file) {
      res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
      return;
    }

    const fileInfo = getFileInfo(file);
    const uploadData: UploadDocumentRequest = {
      type: req.body.type,
      fileName: fileInfo.fileName,
      fileSize: fileInfo.fileSize,
      mimeType: fileInfo.mimeType
    };

    validateSchema(UploadDocumentSchema, uploadData);

    const document = await this.studentService.uploadDocument(
      req.user.tenantId, 
      id, 
      uploadData, 
      fileInfo.filePath,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: 'Document uploaded successfully',
      data: document
    });
  }

  async validateDocument(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id, documentId } = req.params;
    const data = validateSchema(ValidateDocumentSchema, req.body);
    
    const document = await this.studentService.validateDocument(
      req.user.tenantId, 
      documentId, 
      data, 
      req.user.id
    );

    res.json({
      success: true,
      message: 'Document validation updated successfully',
      data: document
    });
  }

  async getDossier(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) return;

    const { id } = req.params;
    const dossier = await this.studentService.getDossier(req.user.tenantId, id, req.user);

    res.json({
      success: true,
      data: dossier
    });
  }
}