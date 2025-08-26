import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger';
import { Order, OrderStatus } from '../models/orderModel';
import { validateOrderRequest } from '../validators/orderValidator';

const pool = new Pool();

// Middleware for authenticating JWT
default async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.headers['authorization'];
    if (!token) {
      return res.status(401).json({ message: 'Access token is required' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    logger.error('Authentication error', error);
    return res.status(401).json({ message: 'Invalid access token' });
  }
}

// Middleware for authorizing user role
function authorize(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
}

// Create a new order
async function createOrder(req: Request, res: Response) {
  try {
    validateOrderRequest(req.body);
    const { projectId, items, totalAmount } = req.body;
    const orderId = uuidv4();
    await pool.query(
      'INSERT INTO Orders (id, project_id, items, total_amount, status) VALUES ($1, $2, $3, $4, $5)',
      [orderId, projectId, JSON.stringify(items), totalAmount, OrderStatus.PENDING]
    );
    res.status(201).json({ message: 'Order created successfully', orderId });
  } catch (error) {
    logger.error('Error creating order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Get a list of orders
async function getOrders(req: Request, res: Response) {
  try {
    const { rows } = await pool.query('SELECT * FROM Orders WHERE project_id = $1', [req.params.projectId]);
    res.status(200).json(rows);
  } catch (error) {
    logger.error('Error retrieving orders', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Update an order
async function updateOrder(req: Request, res: Response) {
  try {
    validateOrderRequest(req.body);
    const { orderId } = req.params;
    const { items, totalAmount, status } = req.body;
    await pool.query(
      'UPDATE Orders SET items = $1, total_amount = $2, status = $3 WHERE id = $4',
      [JSON.stringify(items), totalAmount, status, orderId]
    );
    res.status(200).json({ message: 'Order updated successfully' });
  } catch (error) {
    logger.error('Error updating order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Delete an order
async function deleteOrder(req: Request, res: Response) {
  try {
    const { orderId } = req.params;
    await pool.query('DELETE FROM Orders WHERE id = $1', [orderId]);
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    logger.error('Error deleting order', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export { authenticate, authorize, createOrder, getOrders, updateOrder, deleteOrder };