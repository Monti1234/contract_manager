import { Router } from 'express';
import { StudentController } from '../controllers/student.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requireRole, requirePermission, requireOwnership } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { UserRole } from '@contract-manager/shared';

const router = Router();
const studentController = new StudentController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students (with pagination and filtering)
 *     tags: [Students]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *       - in: query
 *         name: isBlocked
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *       403:
 *         description: Insufficient permissions
 */
router.get('/', 
  requirePermission('students', 'read'), 
  asyncHandler(studentController.getStudents.bind(studentController))
);

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create student profile
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - studentId
 *               - category
 *               - academicYear
 *             properties:
 *               userId:
 *                 type: string
 *                 format: uuid
 *               studentId:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [DOCTORAL, MASTERS, UNDERGRADUATE, TUTOR, RESEARCH_ASSISTANT, TEACHING_ASSISTANT]
 *               academicYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{4}$'
 *               program:
 *                 type: string
 *               yearOfStudy:
 *                 type: integer
 *               supervisor:
 *                 type: string
 *     responses:
 *       201:
 *         description: Student profile created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Student already exists
 */
router.post('/', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN), 
  asyncHandler(studentController.createStudent.bind(studentController))
);

/**
 * @swagger
 * /students/{id}:
 *   get:
 *     summary: Get student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Student retrieved successfully
 *       404:
 *         description: Student not found
 */
router.get('/:id', 
  requireOwnership(),
  asyncHandler(studentController.getStudent.bind(studentController))
);

/**
 * @swagger
 * /students/{id}:
 *   put:
 *     summary: Update student profile
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category:
 *                 type: string
 *               academicYear:
 *                 type: string
 *               program:
 *                 type: string
 *               yearOfStudy:
 *                 type: integer
 *               supervisor:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 */
router.put('/:id', 
  requireOwnership(),
  asyncHandler(studentController.updateStudent.bind(studentController))
);

/**
 * @swagger
 * /students/{id}/block:
 *   post:
 *     summary: Block/unblock student
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isBlocked
 *             properties:
 *               isBlocked:
 *                 type: boolean
 *               blockReason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student block status updated
 *       404:
 *         description: Student not found
 */
router.post('/:id/block', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN),
  asyncHandler(studentController.blockStudent.bind(studentController))
);

/**
 * @swagger
 * /students/{id}/documents:
 *   get:
 *     summary: Get student documents
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Documents retrieved successfully
 */
router.get('/:id/documents', 
  requireOwnership(),
  asyncHandler(studentController.getDocuments.bind(studentController))
);

/**
 * @swagger
 * /students/{id}/documents:
 *   post:
 *     summary: Upload student document
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - type
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               type:
 *                 type: string
 *                 enum: [ID_CARD, STUDENT_CARD, TAX_FORM, BANK_DETAILS, CERTIFICATE]
 *     responses:
 *       201:
 *         description: Document uploaded successfully
 *       400:
 *         description: Invalid file or validation error
 */
router.post('/:id/documents', 
  requireOwnership(),
  upload.single('file'),
  asyncHandler(studentController.uploadDocument.bind(studentController))
);

/**
 * @swagger
 * /students/{id}/documents/{documentId}/validate:
 *   post:
 *     summary: Validate student document
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isValidated
 *             properties:
 *               isValidated:
 *                 type: boolean
 *               validationNotes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Document validation updated
 *       404:
 *         description: Document not found
 */
router.post('/:id/documents/:documentId/validate', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN),
  asyncHandler(studentController.validateDocument.bind(studentController))
);

/**
 * @swagger
 * /students/{id}/dossier:
 *   get:
 *     summary: Get student dossier
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Dossier retrieved successfully
 */
router.get('/:id/dossier', 
  requireOwnership(),
  asyncHandler(studentController.getDossier.bind(studentController))
);

export default router;