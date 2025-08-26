import type { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../db';
import jwt from 'jsonwebtoken';

const authenticate = (req: NextApiRequest) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) throw new Error('Authentication token missing');
  return jwt.verify(token, process.env.JWT_SECRET);
};

const getUsers = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    authenticate(req);

    const { rows } = await pool.query('SELECT id, name, email, role FROM Users');
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export default getUsers;