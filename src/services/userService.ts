import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { User } from '../models/user';

const pool = new Pool();

export class UserService {
  private jwtSecret: string;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';
  }

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [name, email, hashedPassword]
      );

      const user: User = result.rows[0];

      res.status(201).json({ id: user.id, name: user.name, email: user.email });
    } catch (error) {
      console.error('Error during registration:', error);
      return next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user: User = result.rows[0];

      const isPasswordValid = await bcrypt.compare(password, user.password_hash);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id, role: user.role }, this.jwtSecret, {
        expiresIn: '1h'
      });

      res.json({ token });
    } catch (error) {
      console.error('Error during login:', error);
      return next(error);
    }
  }

  async authenticateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, this.jwtSecret, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  }

  async getUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.userId;
      const result = await pool.query('SELECT id, name, email FROM Users WHERE id = $1', [userId]);
      const user = result.rows[0];

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      return next(error);
    }
  }
}

export default new UserService();
