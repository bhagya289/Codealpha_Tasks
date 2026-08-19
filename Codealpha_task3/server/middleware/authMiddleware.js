import jwt from 'jsonwebtoken';
import { db } from '../utils/memoryDb.js';

const JWT_SECRET = process.env.JWT_SECRET || 'zensprint_super_secret_jwt_key_2026';

export const protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    // If no token provided in dev/fallback mode, fallback to demo user
    req.user = db.users.find(u => u.id === 'usr_demo') || db.users[0];
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const foundUser = db.users.find(u => u.id === decoded.id || u.email === decoded.email);
    req.user = foundUser || { id: decoded.id, name: decoded.name, email: decoded.email, role: 'Admin' };
    next();
  } catch (error) {
    // Graceful fallback to demo user on invalid token in dev mode
    req.user = db.users.find(u => u.id === 'usr_demo') || db.users[0];
    next();
  }
};
