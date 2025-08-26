import { Request, Response, NextFunction } from 'express';
import { Users } from '../models';

export class AdminService {
  async assignRole(userId: number, projectId: number, role: string): Promise<void> {
    try {
      // Validate role
      const validRoles = ['admin', 'editor', 'viewer'];
      if (!validRoles.includes(role)) {
        throw new Error('Invalid role');
      }
      // Assign role
      await Users.update({ role }, { where: { id: userId, projectId } });
    } catch (error) {
      console.error('Error assigning role:', error);
      throw new Error('Failed to assign role');
    }
  }

  async getUserRoles(userId: number): Promise<any> {
    try {
      const roles = await Users.findAll({ where: { id: userId }, attributes: ['projectId', 'role'] });
      return roles;
    } catch (error) {
      console.error('Error fetching user roles:', error);
      throw new Error('Failed to fetch user roles');
    }
  }

  // Middleware for role-based access control
  roleMiddleware(requiredRole: string) {
    return (req: Request, res: Response, next: NextFunction) => {
      const userRole = req.user.role; // Assume user role is set in request object
      if (userRole !== requiredRole) {
        return res.status(403).json({ message: 'Access denied' });
      }
      next();
    };
  }
}
