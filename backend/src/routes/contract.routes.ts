import { Router } from 'express';
import { ContractController } from '../controllers/contract.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requireRole, requirePermission, requireOwnership } from '../middleware/auth';
import { UserRole } from '@contract-manager/shared';

const router = Router();
const contractController = new ContractController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /contracts:
 *   get:
 *     summary: Get all contracts
 *     tags: [Contracts]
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
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: string
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contracts retrieved successfully
 */
router.get('/', 
  requirePermission('contracts', 'read'), 
  asyncHandler(contractController.getContracts.bind(contractController))
);

/**
 * @swagger
 * /contracts:
 *   post:
 *     summary: Create new contract
 *     tags: [Contracts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - startDate
 *               - endDate
 *               - maxHours
 *               - hourlyRate
 *               - activities
 *             properties:
 *               studentId:
 *                 type: string
 *                 format: uuid
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               maxHours:
 *                 type: integer
 *                 minimum: 1
 *               hourlyRate:
 *                 type: number
 *                 minimum: 0
 *               description:
 *                 type: string
 *               terms:
 *                 type: string
 *               activities:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     activityPlanId:
 *                       type: string
 *                       format: uuid
 *                     allocatedHours:
 *                       type: integer
 *                     hourlyRate:
 *                       type: number
 *                     description:
 *                       type: string
 *     responses:
 *       201:
 *         description: Contract created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN), 
  asyncHandler(contractController.createContract.bind(contractController))
);

/**
 * @swagger
 * /contracts/{id}:
 *   get:
 *     summary: Get contract by ID
 *     tags: [Contracts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Contract retrieved successfully
 *       404:
 *         description: Contract not found
 */
router.get('/:id', 
  requireOwnership(),
  asyncHandler(contractController.getContract.bind(contractController))
);

/**
 * @swagger
 * /contracts/{id}:
 *   put:
 *     summary: Update contract
 *     tags: [Contracts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Contract updated successfully
 */
router.put('/:id', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN),
  asyncHandler(contractController.updateContract.bind(contractController))
);

/**
 * @swagger
 * /contracts/{id}/approve:
 *   post:
 *     summary: Approve or reject contract
 *     tags: [Contracts]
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
 *                 enum: [ACTIVE, REJECTED]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Contract approval updated
 */
router.post('/:id/approve', 
  requirePermission('contracts', 'approve'),
  asyncHandler(contractController.approveContract.bind(contractController))
);

/**
 * @swagger
 * /contracts/{id}/amendments:
 *   get:
 *     summary: Get contract amendments
 *     tags: [Contracts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Amendments retrieved successfully
 */
router.get('/:id/amendments', 
  requireOwnership(),
  asyncHandler(contractController.getAmendments.bind(contractController))
);

/**
 * @swagger
 * /contracts/{id}/amendments:
 *   post:
 *     summary: Create contract amendment
 *     tags: [Contracts]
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
 *               - type
 *               - description
 *               - changes
 *               - effectiveDate
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [HOURS_CHANGE, RATE_CHANGE, PERIOD_EXTENSION, ACTIVITY_CHANGE, SUSPENSION, TERMINATION]
 *               description:
 *                 type: string
 *               changes:
 *                 type: object
 *               effectiveDate:
 *                 type: string
 *                 format: date-time
 *               reason:
 *                 type: string
 *     responses:
 *       201:
 *         description: Amendment created successfully
 */
router.post('/:id/amendments', 
  requireRole(UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN),
  asyncHandler(contractController.createAmendment.bind(contractController))
);

export default router;