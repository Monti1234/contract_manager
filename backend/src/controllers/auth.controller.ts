import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { 
  LoginRequest, 
  RegisterRequest, 
  ForgotPasswordRequest, 
  ResetPasswordRequest,
  RefreshTokenRequest,
  ChangePasswordRequest,
  validateSchema,
  LoginSchema,
  RegisterSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  RefreshTokenSchema,
  ChangePasswordSchema
} from '@contract-manager/shared';
import { AuthenticatedRequest } from '../middleware/auth';

export class AuthController {
  private authService = new AuthService();

  async register(req: Request, res: Response): Promise<void> {
    const data = validateSchema(RegisterSchema, req.body);
    const result = await this.authService.register(data);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const data = validateSchema(LoginSchema, req.body);
    const ipAddress = req.ip || req.connection.remoteAddress || 'unknown';
    const userAgent = req.get('User-Agent') || 'unknown';
    
    const result = await this.authService.login(data, ipAddress, userAgent);
    
    res.json({
      success: true,
      message: 'Login successful',
      data: result
    });
  }

  async refreshToken(req: Request, res: Response): Promise<void> {
    const data = validateSchema(RefreshTokenSchema, req.body);
    const result = await this.authService.refreshToken(data.refreshToken);
    
    res.json({
      success: true,
      message: 'Token refreshed successfully',
      data: result
    });
  }

  async logout(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    const refreshToken = req.body.refreshToken;
    await this.authService.logout(req.user.id, refreshToken);
    
    res.json({
      success: true,
      message: 'Logout successful'
    });
  }

  async forgotPassword(req: Request, res: Response): Promise<void> {
    const data = validateSchema(ForgotPasswordSchema, req.body);
    await this.authService.forgotPassword(data);
    
    res.json({
      success: true,
      message: 'Password reset email sent if account exists'
    });
  }

  async resetPassword(req: Request, res: Response): Promise<void> {
    const data = validateSchema(ResetPasswordSchema, req.body);
    await this.authService.resetPassword(data);
    
    res.json({
      success: true,
      message: 'Password reset successful'
    });
  }

  async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    const profile = await this.authService.getProfile(req.user.id);
    
    res.json({
      success: true,
      data: profile
    });
  }

  async changePassword(req: AuthenticatedRequest, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    const data = validateSchema(ChangePasswordSchema, req.body);
    await this.authService.changePassword(req.user.id, data);
    
    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  }
}