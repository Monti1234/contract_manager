import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requireRole, requirePermission, requireOwnership } from '../middleware/auth';
import { UserRole } from '@contract-manager/shared';

const router = Router();
const paymentController = new PaymentController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /payments:
 *   get:
 *     summary: Get all payments
 *     tags: [Payments]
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
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: monthYear
 *         schema:
 *           type: string
 *           pattern: '^\\d{4}-\\d{2}$'
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 */
router.get('/', 
  requirePermission('payments', 'read'), 
  asyncHandler(paymentController.getPayments.bind(paymentController))
);

/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Create payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - contractId
 *               - type
 *               - amount
 *               - monthYear
 *               - scheduledDate
 *             properties:
 *               studentId:
 *                 type: string
 *                 format: uuid
 *               contractId:
 *                 type: string
 *                 format: uuid
 *               type:
 *                 type: string
 *                 enum: [ADVANCE, BALANCE, FINAL]
 *               amount:
 *                 type: number
 *                 minimum: 0
 *               monthYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{2}$'
 *               scheduledDate:
 *                 type: string
 *                 format: date-time
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment created successfully
 */
router.post('/', 
  requireRole(UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN), 
  asyncHandler(paymentController.createPayment.bind(paymentController))
);

/**
 * @swagger
 * /payments/batches:
 *   get:
 *     summary: Get payment batches
 *     tags: [Payments]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: monthYear
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment batches retrieved successfully
 */
router.get('/batches', 
  requirePermission('payments', 'read'),
  asyncHandler(paymentController.getPaymentBatches.bind(paymentController))
);

/**
 * @swagger
 * /payments/batches:
 *   post:
 *     summary: Create payment batch
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - monthYear
 *               - scheduledDate
 *               - paymentIds
 *               - exportFormat
 *             properties:
 *               monthYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{2}$'
 *               scheduledDate:
 *                 type: string
 *                 format: date-time
 *               paymentIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *               exportFormat:
 *                 type: string
 *                 enum: [CSV, XML, JSON, SEPA]
 *     responses:
 *       201:
 *         description: Payment batch created successfully
 */
router.post('/batches', 
  requireRole(UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN),
  asyncHandler(paymentController.createPaymentBatch.bind(paymentController))
);

/**
 * @swagger
 * /payments/batches/{id}/process:
 *   post:
 *     summary: Process payment batch
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Payment batch processed successfully
 */
router.post('/batches/:id/process', 
  requireRole(UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN),
  asyncHandler(paymentController.processPaymentBatch.bind(paymentController))
);

/**
 * @swagger
 * /payments/batches/{id}/export:
 *   get:
 *     summary: Export payment batch
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Payment batch exported successfully
 */
router.get('/batches/:id/export', 
  requirePermission('payments', 'export'),
  asyncHandler(paymentController.exportPaymentBatch.bind(paymentController))
);

/**
 * @swagger
 * /payments/advances:
 *   post:
 *     summary: Create advance payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - contractId
 *               - percentage
 *               - monthYear
 *               - scheduledDate
 *             properties:
 *               studentId:
 *                 type: string
 *                 format: uuid
 *               contractId:
 *                 type: string
 *                 format: uuid
 *               percentage:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 100
 *               monthYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{2}$'
 *               scheduledDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Advance payment created successfully
 */
router.post('/advances', 
  requireRole(UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN),
  asyncHandler(paymentController.createAdvancePayment.bind(paymentController))
);

export default router;