import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { logErrors } from '../middleware/logging';
import { getAdminDashboard, createUser, updateUser, deleteUser, listUsers } from '../controllers/adminController';

const router = express.Router();

// Middleware for authentication and authorization
router.use(verifyAdminToken);

// Error handling middleware
router.use(logErrors);

// Admin Dashboard
router.get('/dashboard', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const dashboardData = await getAdminDashboard();
    res.status(200).json(dashboardData);
  } catch (error) {
    next(error);
  }
});

// List all users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await listUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/users',
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('role').isString().notEmpty(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }
);

// Update a user
router.put('/users/:id',
  param('id').isUUID(),
  body('name').optional().isString(),
  body('email').optional().isEmail(),
  body('role').optional().isString(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await updateUser(req.params.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a user
router.delete('/users/:id',
  param('id').isUUID(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      await deleteUser(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
