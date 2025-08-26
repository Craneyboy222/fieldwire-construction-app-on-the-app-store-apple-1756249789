import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user';
import { logger } from '../utils/logger';
import { validateLoginInput, validateRegisterInput } from '../validation/authValidation';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRATION = '1h';

export class AuthService {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error } = validateRegisterInput(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      const { name, email, password } = req.body;
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) return res.status(400).json({ message: 'User already exists' });

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const newUser = await User.create({ name, email, password_hash: passwordHash });

      const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

      res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } });
    } catch (err) {
      logger.error('Error registering user', err);
      next(err);
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error } = validateLoginInput(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(404).json({ message: 'Invalid credentials' });

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) return res.status(404).json({ message: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

      res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      logger.error('Error logging in user', err);
      next(err);
    }
  }

  public static authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: 'Access denied, no token provided' });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      logger.error('Invalid token', err);
      res.status(400).json({ message: 'Invalid token' });
    }
  }
}
