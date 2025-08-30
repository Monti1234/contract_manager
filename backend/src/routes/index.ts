import { Express } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import studentRoutes from './student.routes';
import contractRoutes from './contract.routes';
import hoursRoutes from './hours.routes';
import budgetRoutes from './budget.routes';
import paymentRoutes from './payment.routes';
import dashboardRoutes from './dashboard.routes';
import { notFoundHandler } from '../middleware/errorHandler';

export function setupRoutes(app: Express): void {
  // Health check
  app.get('/health', (req, res) => {
    res.json({ 
      success: true, 
      message: 'University Contract Manager API is running',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  });

  // API routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/users', userRoutes);
  app.use('/api/v1/students', studentRoutes);
  app.use('/api/v1/contracts', contractRoutes);
  app.use('/api/v1/hours', hoursRoutes);
  app.use('/api/v1/budgets', budgetRoutes);
  app.use('/api/v1/payments', paymentRoutes);
  app.use('/api/v1/dashboard', dashboardRoutes);

  // 404 handler
  app.use('*', notFoundHandler);
}