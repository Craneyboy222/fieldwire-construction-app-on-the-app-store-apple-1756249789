import { body, param } from 'express-validator';

export const validateProjectId = param('id').isUUID().withMessage('Project ID must be a valid UUID');
export const validateUserRegistration = [
  body('email').isEmail().withMessage('Email must be valid'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
];
export const validateTaskCreation = [
  body('name').notEmpty().withMessage('Task name is required'),
  body('due_date').isISO8601().withMessage('Due date must be a valid date'),
];