import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Project, Task, Document, RFI, Photo, Video, Integration } from '../models';
import { UserRole } from '../types';
import { verifyToken } from '../middlewares/authMiddleware';
import { logger } from '../utils/logger';

class ProductService {

  public async createProject(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, description, start_date, end_date } = req.body;
      const project = await Project.create({ name, description, start_date, end_date, status: 'active' });

      logger.info('Project created successfully', { projectId: project.id });
      return res.status(201).json(project);
    } catch (error) {
      logger.error('Error creating project', { error: error.message });
      next(error);
    }
  }

  public async getProjects(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const projects = await Project.findAll();
      logger.info('Projects retrieved successfully');
      return res.status(200).json(projects);
    } catch (error) {
      logger.error('Error retrieving projects', { error: error.message });
      next(error);
    }
  }

  public async updateProject(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { name, description, start_date, end_date, status } = req.body;

      const project = await Project.findByPk(id);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      await project.update({ name, description, start_date, end_date, status });
      logger.info('Project updated successfully', { projectId: project.id });
      return res.status(200).json(project);
    } catch (error) {
      logger.error('Error updating project', { error: error.message });
      next(error);
    }
  }

  public async deleteProject(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
    try {
      const { id } = req.params;

      const project = await Project.findByPk(id);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      await project.destroy();
      logger.info('Project deleted successfully', { projectId: project.id });
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting project', { error: error.message });
      next(error);
    }
  }

  // Add additional methods for tasks, documents, RFIs, photos, videos, etc.

}

const productService = new ProductService();
export default productService;
