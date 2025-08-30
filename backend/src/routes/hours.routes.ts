import { Router } from 'express';
import { HoursController } from '../controllers/hours.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requireRole, requirePermission, requireOwnership } from '../middleware/auth';
import { UserRole } from '@contract-manager/shared';

const router = Router();
const hoursController = new HoursController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /hours:
 *   get:
 *     summary: Get hours entries
 *     tags: [Hours]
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
 *         name: studentId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: contractId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: monthYear
 *         schema:
 *           type: string
 *           pattern: '^\\d{4}-\\d{2}$'
 *     responses:
 *       200:
 *         description: Hours entries retrieved successfully
 */
router.get('/', 
  requirePermission('hours', 'read'), 
  asyncHandler(hoursController.getHoursEntries.bind(hoursController))
);

/**
 * @swagger
 * /hours:
 *   post:
 *     summary: Create hours entry
 *     tags: [Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - contractId
 *               - activityId
 *               - date
 *               - hours
 *             properties:
 *               contractId:
 *                 type: string
 *                 format: uuid
 *               activityId:
 *                 type: string
 *                 format: uuid
 *               date:
 *                 type: string
 *                 format: date-time
 *               hours:
 *                 type: number
 *                 minimum: 0.25
 *                 maximum: 12
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Hours entry created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', 
  requireRole(UserRole.STUDENT),
  asyncHandler(hoursController.createHoursEntry.bind(hoursController))
);

/**
 * @swagger
 * /hours/bulk:
 *   post:
 *     summary: Create multiple hours entries
 *     tags: [Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - entries
 *             properties:
 *               entries:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - contractId
 *                     - activityId
 *                     - date
 *                     - hours
 *                   properties:
 *                     contractId:
 *                       type: string
 *                       format: uuid
 *                     activityId:
 *                       type: string
 *                       format: uuid
 *                     date:
 *                       type: string
 *                       format: date-time
 *                     hours:
 *                       type: number
 *                     description:
 *                       type: string
 *     responses:
 *       201:
 *         description: Hours entries created successfully
 */
router.post('/bulk', 
  requireRole(UserRole.STUDENT),
  asyncHandler(hoursController.createBulkHoursEntries.bind(hoursController))
);

/**
 * @swagger
 * /hours/{id}:
 *   get:
 *     summary: Get hours entry by ID
 *     tags: [Hours]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Hours entry retrieved successfully
 */
router.get('/:id', 
  requireOwnership(),
  asyncHandler(hoursController.getHoursEntry.bind(hoursController))
);

/**
 * @swagger
 * /hours/{id}:
 *   put:
 *     summary: Update hours entry
 *     tags: [Hours]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Hours entry updated successfully
 */
router.put('/:id', 
  requireOwnership(),
  asyncHandler(hoursController.updateHoursEntry.bind(hoursController))
);

/**
 * @swagger
 * /hours/{id}/validate:
 *   post:
 *     summary: Validate hours entry
 *     tags: [Hours]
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
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [COMPLETED, REJECTED]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Hours entry validated
 */
router.post('/:id/validate', 
  requirePermission('hours', 'validate'),
  asyncHandler(hoursController.validateHours.bind(hoursController))
);

/**
 * @swagger
 * /hours/certify:
 *   post:
 *     summary: Certify multiple hours entries
 *     tags: [Hours]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - hoursEntryIds
 *               - monthYear
 *             properties:
 *               hoursEntryIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *               monthYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{2}$'
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Hours certified successfully
 */
router.post('/certify', 
  requirePermission('hours', 'certify'),
  asyncHandler(hoursController.certifyHours.bind(hoursController))
);

/**
 * @swagger
 * /hours/summary:
 *   get:
 *     summary: Get hours summary for student/month
 *     tags: [Hours]
 *     parameters:
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: monthYear
 *         schema:
 *           type: string
 *           pattern: '^\\d{4}-\\d{2}$'
 *     responses:
 *       200:
 *         description: Hours summary retrieved successfully
 */
router.get('/summary', 
  requirePermission('hours', 'read'),
  asyncHandler(hoursController.getHoursSummary.bind(hoursController))
);

export default router;