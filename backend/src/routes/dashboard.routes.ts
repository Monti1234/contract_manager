import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticateToken, requirePermission } from '../middleware/auth';

const router = Router();
const dashboardController = new DashboardController();

// All routes require authentication
router.use(authenticateToken);

/**
 * @swagger
 * /dashboard/student:
 *   get:
 *     summary: Get student dashboard data
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Student dashboard data retrieved successfully
 */
router.get('/student', 
  asyncHandler(dashboardController.getStudentDashboard.bind(dashboardController))
);

/**
 * @swagger
 * /dashboard/hr:
 *   get:
 *     summary: Get HR manager dashboard data
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: HR dashboard data retrieved successfully
 */
router.get('/hr', 
  requirePermission('users', 'read'),
  asyncHandler(dashboardController.getHRDashboard.bind(dashboardController))
);

/**
 * @swagger
 * /dashboard/finance:
 *   get:
 *     summary: Get finance dashboard data
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Finance dashboard data retrieved successfully
 */
router.get('/finance', 
  requirePermission('payments', 'read'),
  asyncHandler(dashboardController.getFinanceDashboard.bind(dashboardController))
);

/**
 * @swagger
 * /dashboard/department:
 *   get:
 *     summary: Get department manager dashboard data
 *     tags: [Dashboard]
 *     parameters:
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Department dashboard data retrieved successfully
 */
router.get('/department', 
  requirePermission('budgets', 'read'),
  asyncHandler(dashboardController.getDepartmentDashboard.bind(dashboardController))
);

/**
 * @swagger
 * /dashboard/analytics:
 *   get:
 *     summary: Get analytics data
 *     tags: [Dashboard]
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analytics data retrieved successfully
 */
router.get('/analytics', 
  requirePermission('reports', 'read'),
  asyncHandler(dashboardController.getAnalytics.bind(dashboardController))
);

export default router;