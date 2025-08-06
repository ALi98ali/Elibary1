import nodemailer from 'nodemailer';
import { Resend } from 'resend';

// Production-ready email service with multiple providers
export class EmailService {
  private transporter: nodemailer.Transporter | null = null;
  private resend: Resend | null = null;

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders() {
    // Initialize SendGrid/Resend (recommended for production)
    if (process.env.RESEND_API_KEY) {
      this.resend = new Resend(process.env.RESEND_API_KEY);
    }

    // Initialize SMTP (fallback)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        // Production settings
        pool: true,
        maxConnections: 5,
        maxMessages: 100,
        rateLimit: 14, // 14 messages per second
      });
    }
  }

  async sendEmail({ to, subject, text, html }: {
    to: string;
    subject: string;
    text: string;
    html?: string;
  }): Promise<boolean> {
    const maxRetries = 3;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // Try Resend first (recommended for production)
        if (this.resend) {
          await this.resend.emails.send({
            from: process.env.SMTP_FROM || 'noreply@yourdomain.com',
            to: [to],
            subject,
            text,
            html: html || text,
          });
          console.log(`Email sent successfully via Resend to ${to}`);
          return true;
        }

        // Fallback to SMTP
        if (this.transporter) {
          await this.transporter.sendMail({
            from: process.env.SMTP_FROM || 'noreply@yourdomain.com',
            to,
            subject,
            text,
            html: html || text,
          });
          console.log(`Email sent successfully via SMTP to ${to}`);
          return true;
        }

        throw new Error('No email provider configured');
      } catch (error) {
        lastError = error as Error;
        console.warn(`Email attempt ${attempt} failed:`, error);
        
        if (attempt < maxRetries) {
          // Wait before retry (exponential backoff)
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }

    // All attempts failed
    console.error('All email attempts failed:', lastError);
    return false;
  }

  async sendVerificationEmail(to: string, token: string): Promise<boolean> {
    const verifyUrl = `${process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
    
    const subject = 'Verify your email address - Dad\'s Library';
    const text = `Welcome to Dad's Library! Please verify your email by clicking the following link: ${verifyUrl}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Welcome to Dad's Library!</h2>
        <p>Thank you for registering. Please verify your email address by clicking the button below:</p>
        <a href="${verifyUrl}" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">Verify Email Address</a>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #6b7280;">${verifyUrl}</p>
        <p>This link will expire in 24 hours.</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">If you didn't create an account, you can safely ignore this email.</p>
      </div>
    `;

    return this.sendEmail({ to, subject, text, html });
  }

  async sendPasswordResetEmail(to: string, token: string): Promise<boolean> {
    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
    
    const subject = 'Reset your password - Dad\'s Library';
    const text = `You requested a password reset. Click this link to reset your password: ${resetUrl}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">Reset Your Password</h2>
        <p>You requested a password reset for your Dad's Library account. Click the button below to reset your password:</p>
        <a href="${resetUrl}" style="display: inline-block; background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">Reset Password</a>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #6b7280;">${resetUrl}</p>
        <p>This link will expire in 1 hour.</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">If you didn't request a password reset, you can safely ignore this email.</p>
      </div>
    `;

    return this.sendEmail({ to, subject, text, html });
  }
}

// Singleton instance
const emailService = new EmailService();

// Legacy function for backward compatibility
export async function sendPaymentNotification({ to, subject, text }: { to: string; subject: string; text: string }) {
  return emailService.sendEmail({ to, subject, text });
}

// Export the service for direct use
export { emailService };
