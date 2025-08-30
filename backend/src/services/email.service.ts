import nodemailer from 'nodemailer';
import { config } from '../config';
import { logger } from '../utils/logger';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: config.email.host,
      port: config.email.port,
      secure: config.email.port === 465,
      auth: {
        user: config.email.user,
        pass: config.email.pass
      }
    });
  }

  async sendPasswordResetEmail(email: string, resetToken: string): Promise<void> {
    const resetUrl = `${config.cors.origin}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: config.email.from,
      to: email,
      subject: 'Password Reset Request - University Contract Manager',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Password Reset Request</h2>
          <p>You have requested to reset your password for the University Contract Manager platform.</p>
          <p>Please click the link below to reset your password:</p>
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #3B82F6; color: white; text-decoration: none; border-radius: 6px;">Reset Password</a>
          <p>This link will expire in 1 hour.</p>
          <p>If you did not request this password reset, please ignore this email.</p>
          <hr>
          <p style="color: #666; font-size: 12px;">University Contract Manager Platform</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      logger.info(`Password reset email sent to ${email}`);
    } catch (error) {
      logger.error('Failed to send password reset email:', error);
      throw new Error('Failed to send email');
    }
  }

  async sendContractNotification(
    email: string, 
    studentName: string, 
    contractNumber: string, 
    action: 'created' | 'approved' | 'rejected'
  ): Promise<void> {
    const subject = `Contract ${action.charAt(0).toUpperCase() + action.slice(1)} - ${contractNumber}`;
    
    let content = '';
    switch (action) {
      case 'created':
        content = `Your contract ${contractNumber} has been created and is pending approval.`;
        break;
      case 'approved':
        content = `Your contract ${contractNumber} has been approved and is now active.`;
        break;
      case 'rejected':
        content = `Your contract ${contractNumber} has been rejected. Please contact your HR manager for more information.`;
        break;
    }

    const mailOptions = {
      from: config.email.from,
      to: email,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Contract Notification</h2>
          <p>Dear ${studentName},</p>
          <p>${content}</p>
          <p>You can view your contract details by logging into the platform.</p>
          <a href="${config.cors.origin}/dashboard" style="display: inline-block; padding: 12px 24px; background-color: #3B82F6; color: white; text-decoration: none; border-radius: 6px;">View Dashboard</a>
          <hr>
          <p style="color: #666; font-size: 12px;">University Contract Manager Platform</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      logger.info(`Contract notification sent to ${email} for ${action}`);
    } catch (error) {
      logger.error('Failed to send contract notification:', error);
    }
  }

  async sendHoursNotification(
    email: string,
    studentName: string,
    monthYear: string,
    action: 'validated' | 'certified' | 'rejected'
  ): Promise<void> {
    const subject = `Hours ${action.charAt(0).toUpperCase() + action.slice(1)} - ${monthYear}`;
    
    let content = '';
    switch (action) {
      case 'validated':
        content = `Your submitted hours for ${monthYear} have been validated.`;
        break;
      case 'certified':
        content = `Your hours for ${monthYear} have been certified and are ready for payment processing.`;
        break;
      case 'rejected':
        content = `Your submitted hours for ${monthYear} have been rejected. Please review and resubmit.`;
        break;
    }

    const mailOptions = {
      from: config.email.from,
      to: email,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Hours Update</h2>
          <p>Dear ${studentName},</p>
          <p>${content}</p>
          <p>You can view your hours details by logging into the platform.</p>
          <a href="${config.cors.origin}/dashboard" style="display: inline-block; padding: 12px 24px; background-color: #3B82F6; color: white; text-decoration: none; border-radius: 6px;">View Dashboard</a>
          <hr>
          <p style="color: #666; font-size: 12px;">University Contract Manager Platform</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      logger.info(`Hours notification sent to ${email} for ${action}`);
    } catch (error) {
      logger.error('Failed to send hours notification:', error);
    }
  }

  async sendPaymentNotification(
    email: string,
    studentName: string,
    amount: number,
    monthYear: string,
    type: 'advance' | 'balance'
  ): Promise<void> {
    const subject = `Payment Processed - ${monthYear}`;
    const paymentType = type === 'advance' ? 'Advance Payment' : 'Balance Payment';
    
    const mailOptions = {
      from: config.email.from,
      to: email,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Payment Notification</h2>
          <p>Dear ${studentName},</p>
          <p>Your ${paymentType} for ${monthYear} has been processed.</p>
          <p><strong>Amount:</strong> €${amount.toFixed(2)}</p>
          <p>The payment should appear in your account within 2-3 business days.</p>
          <a href="${config.cors.origin}/dashboard" style="display: inline-block; padding: 12px 24px; background-color: #3B82F6; color: white; text-decoration: none; border-radius: 6px;">View Payment History</a>
          <hr>
          <p style="color: #666; font-size: 12px;">University Contract Manager Platform</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      logger.info(`Payment notification sent to ${email}`);
    } catch (error) {
      logger.error('Failed to send payment notification:', error);
    }
  }
}