import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT } from '../middleware/auth';
import { authorizeRole } from '../middleware/authorize';
import { Order, createOrder, getOrderById, updateOrder, deleteOrder } from '../services/orderService';
import { Role } from '../models/role';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateJWT,
  authorizeRole([Role.ADMIN, Role.MANAGER]),
  body('productId').isInt(),
  body('quantity').isInt({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId, quantity } = req.body;
      const order: Order = await createOrder(productId, quantity);
      res.status(201).json(order);
    } catch (err) {
      next(err);
    }
  }
);

// Get an order by ID
router.get(
  '/:id',
  authenticateJWT,
  authorizeRole([Role.ADMIN, Role.MANAGER, Role.USER]),
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (err) {
      next(err);
    }
  }
);

// Update an order
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole([Role.ADMIN, Role.MANAGER]),
  param('id').isInt(),
  body('quantity').optional().isInt({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const { quantity } = req.body;
      const updatedOrder = await updateOrder(orderId, { quantity });
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(updatedOrder);
    } catch (err) {
      next(err);
    }
  }
);

// Delete an order
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRole([Role.ADMIN, Role.MANAGER]),
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const success = await deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

router.use(errorHandler);

export default router;
