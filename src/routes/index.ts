import express from 'express';
import { apiRouter } from './api';

const router = express.Router();

// API Routes
router.use('/api', apiRouter);

export { router };
