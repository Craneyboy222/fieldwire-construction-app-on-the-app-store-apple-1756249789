import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@example.com',
    pass: 'your-email-password'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string) {
    const mailOptions = {
      from: 'your-email@example.com',
      to,
      subject,
      text
    };

    try {
      await transporter.sendMail(mailOptions);
      Logger.info(`Email sent to ${to}`);
    } catch (error) {
      Logger.error('Error sending email', error);
      throw new Error('Email sending failed');
    }
  }
}