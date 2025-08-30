import { Router } from 'express';
import { BudgetController } from '../controllers/budget.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requireRole, requirePermission } from '../middleware/auth';
import { UserRole } from '@contract-manager/shared';

const router = Router();
const budgetController = new BudgetController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /budgets:
 *   get:
 *     summary: Get all budgets
 *     tags: [Budgets]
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
 *         name: academicYear
 *         schema:
 *           type: string
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Budgets retrieved successfully
 */
router.get('/', 
  requirePermission('budgets', 'read'), 
  asyncHandler(budgetController.getBudgets.bind(budgetController))
);

/**
 * @swagger
 * /budgets:
 *   post:
 *     summary: Create new budget
 *     tags: [Budgets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *               - academicYear
 *               - department
 *               - totalAmount
 *               - startDate
 *               - endDate
 *               - ownerId
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *               academicYear:
 *                 type: string
 *                 pattern: '^\\d{4}-\\d{4}$'
 *               department:
 *                 type: string
 *               totalAmount:
 *                 type: number
 *                 minimum: 0
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               ownerId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Budget created successfully
 */
router.post('/', 
  requireRole(UserRole.RAF, UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN), 
  asyncHandler(budgetController.createBudget.bind(budgetController))
);

/**
 * @swagger
 * /budgets/{id}:
 *   get:
 *     summary: Get budget by ID
 *     tags: [Budgets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Budget retrieved successfully
 */
router.get('/:id', 
  requirePermission('budgets', 'read'),
  asyncHandler(budgetController.getBudget.bind(budgetController))
);

/**
 * @swagger
 * /budgets/{id}/activity-plans:
 *   get:
 *     summary: Get activity plans for budget
 *     tags: [Budgets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Activity plans retrieved successfully
 */
router.get('/:id/activity-plans', 
  requirePermission('budgets', 'read'),
  asyncHandler(budgetController.getActivityPlans.bind(budgetController))
);

/**
 * @swagger
 * /budgets/{id}/activity-plans:
 *   post:
 *     summary: Create activity plan
 *     tags: [Budgets]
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
 *               - name
 *               - code
 *               - allocatedAmount
 *               - maxStudents
 *               - hourlyRate
 *               - startDate
 *               - endDate
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *               description:
 *                 type: string
 *               allocatedAmount:
 *                 type: number
 *                 minimum: 0
 *               maxStudents:
 *                 type: integer
 *                 minimum: 1
 *               hourlyRate:
 *                 type: number
 *                 minimum: 0
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Activity plan created successfully
 */
router.post('/:id/activity-plans', 
  requireRole(UserRole.RAF, UserRole.DEPARTMENT_MANAGER, UserRole.SYSTEM_ADMIN),
  asyncHandler(budgetController.createActivityPlan.bind(budgetController))
);

/**
 * @swagger
 * /budgets/{id}/tracking:
 *   get:
 *     summary: Get budget tracking data
 *     tags: [Budgets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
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
 *         description: Budget tracking data retrieved successfully
 */
router.get('/:id/tracking', 
  requirePermission('budgets', 'read'),
  asyncHandler(budgetController.getBudgetTracking.bind(budgetController))
);

export default router;