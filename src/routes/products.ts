import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { body, param, validationResult } from 'express-validator';
import { ProductService } from '../services/productService';
import { Product } from '../models/product';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err);
  res.status(500).json({ message: 'Internal server error' });
};

// Validate JWT token
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Validate user roles
const authorizeRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user.role !== role) {
      return res.sendStatus(403);
    }
    next();
  };
};

// Service initialization
const productService = new ProductService();

// Route: Get all products
router.get('/', authenticateToken, authorizeRole('admin'), async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// Route: Create a new product
router.post('/',
  authenticateToken,
  authorizeRole('admin'),
  body('name').isString(),
  body('description').isString(),
  body('price').isNumeric(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const productData: Product = req.body;
      const newProduct = await productService.createProduct(productData);
      res.status(201).json(newProduct);
    } catch (err) {
      next(err);
    }
  }
);

// Route: Get product by ID
router.get('/:id',
  authenticateToken,
  authorizeRole('user'),
  param('id').isUUID(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const productId = req.params.id;
      const product = await productService.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (err) {
      next(err);
    }
  }
);

// Route: Update a product
router.put('/:id',
  authenticateToken,
  authorizeRole('admin'),
  param('id').isUUID(),
  body('name').optional().isString(),
  body('description').optional().isString(),
  body('price').optional().isNumeric(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const productId = req.params.id;
      const productData: Partial<Product> = req.body;
      const updatedProduct = await productService.updateProduct(productId, productData);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (err) {
      next(err);
    }
  }
);

// Route: Delete a product
router.delete('/:id',
  authenticateToken,
  authorizeRole('admin'),
  param('id').isUUID(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const productId = req.params.id;
      const result = await productService.deleteProduct(productId);
      if (!result) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

// Apply error handler middleware
router.use(errorHandler);

export default router;
